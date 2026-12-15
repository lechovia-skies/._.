/**
 * Prepares the owner's aircraft models (generated with Tripo) for the game. Each model is turned into the game's
 * body frame (nose toward -z, y up, centred on its bounding box, exactly 1 long), simplified, given WebP textures and
 * meshopt-compressed geometry.
 *
 * The F-35A and Su-57 models (revision 7) were cut to about 25,000 triangles and 1024 px textures, from about 11 MB to
 * about 0.4 MB each. The A-10C (revision 51) keeps far more: three levels of detail in one file (lod0 for close up,
 * lod1 and lod2 for further out; aircraft-meshes.ts switches between them by distance) and 2048 px textures. The An-12
 * (revision 54) does the same, and its propeller blades are cut out: the game spins discs in their place.
 *
 * The results in src/client/assets/models/ are committed, so normal builds never need this script. The originals are
 * not committed: put them in models-src/ (ignored by git) or pass their folder. A model whose original is missing
 * is skipped, so one model can be redone without the others' originals.
 *
 * Run: node tools/prepare-models.ts [folder with the original .glb files]
 */
import { existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { type Document, getBounds, type mat4, type Node, NodeIO, type Primitive, type Scene } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { dedup, meshopt, prune, quantize, simplify, simplifyPrimitive, textureCompress, transformMesh, weld } from '@gltf-transform/functions';
import { MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer';
import sharp from 'sharp';

/** One level of detail: the share of the original's vertices the simplifier aims for, and the error it may make. */
interface Lod {
  ratio: number;
  error: number;
}

interface ModelSource {
  file: string;
  /** turn about +y that brings the nose to -z */
  yawDeg: number;
  /** then a turn about +z that levels the wings */
  rollDeg: number;
  /** levels of detail, closest first (default one level, KEEP_RATIO) */
  lods?: readonly Lod[];
  /** texture size (default TEXTURE_PX) */
  texturePx?: number;
  /** propeller blades to cut out, in the fitted model (1 long) */
  cutBlades?: BladeCut;
  /**
   * After the fit, move the model up this far (lengths): a transport's tall fin puts its bounding-box centre high
   * above the fuselage, and the fuselage must sit round the jet's centre with its belly clear of the runway on the
   * gear (revision 54).
   */
  raiseY?: number;
  /**
   * Leave out the normal map (revision 54): the An-12's is all but flat (127 ± 4 of 255), and with it the model drew
   * black in the game.
   */
  dropNormalMap?: boolean;
}

/** Triangles with every corner in this band of z and this range of distance from a hub's axis are a blade's. */
interface BladeCut {
  hubs: readonly (readonly [x: number, y: number])[];
  z: readonly [min: number, max: number];
  radius: readonly [min: number, max: number];
}

/**
 * Keyed by aircraft id. The Su-57 model came out yawed and banked; its angles are the ones that make it
 * mirror-symmetric about the x = 0 plane (a search over area-weighted surface samples, 2026-10-01).
 */
const MODELS: Record<string, ModelSource> = {
  shade: { file: 'US_Air_Force_F35A.glb', yawDeg: 180, rollDeg: 0 },
  prizrak: { file: 'Russia_Air_Force_Su-57.glb', yawDeg: -81, rollDeg: -7 },
  // The A-10C (revision 51): Tripo's file has the nose toward +z and the wings level. About 227,000 triangles: half
  // of them close up, then about a tenth and a fortieth.
  warthog: {
    file: 'A10.glb',
    yawDeg: 180,
    rollDeg: 0,
    lods: [
      { ratio: 0.5, error: 0.0002 },
      { ratio: 0.1, error: 0.004 },
      { ratio: 0.025, error: 0.02 },
    ],
    texturePx: 2048,
  },
  // The An-12 (revision 54): Tripo's file has the nose toward −x and the wings along z. About 139,000 triangles: 60%
  // close up (it is a big aircraft, seen big), then about an eighth and a thirtieth.
  cub: {
    file: 'An12.glb',
    yawDeg: -90,
    rollDeg: 0,
    lods: [
      { ratio: 0.6, error: 0.0002 },
      { ratio: 0.12, error: 0.004 },
      { ratio: 0.03, error: 0.02 },
    ],
    texturePx: 2048,
    // The fin stands 5 m above the fuselage: raised so the fuselage sits round the centre and the belly 1.2 m above
    // the runway on the gear.
    raiseY: 0.119,
    dropNormalMap: true,
    // The four AI-20 propellers (4.5 m across): blades 0.249–0.262 behind the nose's z of -0.5, out to 0.069 from the
    // hubs; the spinners (within 0.019) and the cowlings (behind the band) stay.
    cutBlades: {
      hubs: [
        [-0.311, -0.043],
        [-0.157, -0.051],
        [0.157, -0.051],
        [0.311, -0.043],
      ],
      z: [-0.267, -0.248],
      radius: [0.019, 0.075],
    },
  },
};

/** Share of vertices the simplifier keeps (about 25,000 of 200,000+ triangles). */
const KEEP_RATIO = 0.12;
const SIMPLIFY_ERROR = 0.0005;
const TEXTURE_PX = 1024;
const WEBP_QUALITY = 82;

const source = process.argv[2] ?? join(process.cwd(), 'models-src');
const out = join(process.cwd(), 'src/client/assets/models');

/** Column-major 4×4 matrix of a turn by `yaw` about +y followed by `roll` about +z. */
function bodyFrame(yawDeg: number, rollDeg: number): mat4 {
  const y = (yawDeg * Math.PI) / 180;
  const r = (rollDeg * Math.PI) / 180;
  const cy = Math.cos(y), sy = Math.sin(y), cr = Math.cos(r), sr = Math.sin(r);
  // Rz(r) · Ry(y)
  return [cr * cy, sr * cy, -sy, 0, -sr, cr, 0, 0, cr * sy, sr * sy, cy, 0, 0, 0, 0, 1];
}

/** Removes the propeller blades' triangles from every mesh; returns how many went. */
function cutBlades(doc: Document, cut: BladeCut): number {
  const v = [0, 0, 0];
  let removed = 0;
  for (const mesh of doc.getRoot().listMeshes()) {
    for (const prim of mesh.listPrimitives()) {
      const pos = prim.getAttribute('POSITION');
      const indices = prim.getIndices();
      const list = indices?.getArray();
      if (!pos || !indices || !list) continue;
      const blade = (i: number): boolean => {
        pos.getElement(i, v);
        if (v[2] < cut.z[0] || v[2] > cut.z[1]) return false;
        return cut.hubs.some(([x, y]) => {
          const r = Math.hypot(v[0] - x, v[1] - y);
          return r > cut.radius[0] && r < cut.radius[1];
        });
      };
      const keep: number[] = [];
      for (let t = 0; t < list.length; t += 3) {
        if (blade(list[t]) && blade(list[t + 1]) && blade(list[t + 2])) removed++;
        else keep.push(list[t], list[t + 1], list[t + 2]);
      }
      indices.setArray(new Uint32Array(keep));
    }
  }
  return removed;
}

/** Column-major matrix that moves the bounding-box centre to the origin and scales the length (z) to 1. */
function unitLength(of: Node | Scene): mat4 {
  const b = getBounds(of);
  const s = 1 / (b.max[2] - b.min[2]);
  const c = [0, 1, 2].map((i) => (b.min[i] + b.max[i]) / 2);
  return [s, 0, 0, 0, 0, s, 0, 0, 0, 0, s, 0, -c[0] * s, -c[1] * s, -c[2] * s, 1];
}

/** A copy of a primitive with copies of its accessors, so simplifying the copy leaves the original whole. */
function copyPrimitive(prim: Primitive): Primitive {
  const copy = prim.clone();
  for (const semantic of copy.listSemantics()) copy.setAttribute(semantic, copy.getAttribute(semantic)?.clone() ?? null);
  const indices = copy.getIndices();
  if (indices) copy.setIndices(indices.clone());
  return copy;
}

/**
 * Levels of detail (revision 51): the scene's nodes go under a node `lod0`, simplified to the first level; each
 * further level is a node `lod<i>` holding simplified copies of every mesh, placed as the originals are.
 */
function buildLods(doc: Document, lods: readonly Lod[]): Node {
  const root = doc.getRoot();
  const scene = root.listScenes()[0];
  const meshNodes = root.listNodes().filter((n) => n.getMesh());
  const lod0 = doc.createNode('lod0');
  for (const child of scene.listChildren()) {
    scene.removeChild(child);
    lod0.addChild(child);
  }
  scene.addChild(lod0);
  lods.forEach((lod, i) => {
    if (i === 0) return;
    const group = doc.createNode(`lod${i}`);
    scene.addChild(group);
    for (const n of meshNodes) {
      const mesh = n.getMesh();
      if (!mesh) continue;
      const copy = doc.createMesh(`${mesh.getName()}-lod${i}`);
      for (const prim of mesh.listPrimitives()) {
        copy.addPrimitive(simplifyPrimitive(copyPrimitive(prim), { simplifier: MeshoptSimplifier, ratio: lod.ratio, error: lod.error }));
      }
      group.addChild(doc.createNode(`${n.getName()}-lod${i}`).setMesh(copy).setMatrix(n.getWorldMatrix()));
    }
  });
  for (const n of meshNodes) {
    for (const prim of n.getMesh()?.listPrimitives() ?? []) {
      simplifyPrimitive(prim, { simplifier: MeshoptSimplifier, ratio: lods[0].ratio, error: lods[0].error });
    }
  }
  return lod0;
}

const triangles = (mesh: { listPrimitives(): Primitive[] }) =>
  mesh.listPrimitives().reduce((n, p) => n + (p.getIndices()?.getCount() ?? 0) / 3, 0);

async function prepare(id: string, m: ModelSource, io: NodeIO): Promise<void> {
  const file = join(source, m.file);
  if (!existsSync(file)) {
    console.log(`${id}: ${file} is not there; skipped`);
    return;
  }
  const doc = await io.read(file);
  const root = doc.getRoot();
  // Tripo adds KHR_materials_volume (no visible effect without transmission) and FB_ngon_encoding (editor-only).
  for (const ext of root.listExtensionsUsed()) ext.dispose();
  if (m.dropNormalMap) for (const material of root.listMaterials()) material.setNormalTexture(null);
  for (const mesh of root.listMeshes()) transformMesh(mesh, bodyFrame(m.yawDeg, m.rollDeg));
  let fitTo: Node | Scene = root.listScenes()[0];
  if (m.cutBlades) {
    // Cut at full detail, where a blade's triangles are small: simplified, they would join hub to tip. Fitted first,
    // so the cut's measures apply (the fit below then barely moves anything).
    const fit = unitLength(fitTo);
    for (const mesh of root.listMeshes()) transformMesh(mesh, fit);
    console.log(`${id}: ${cutBlades(doc, m.cutBlades)} propeller blade triangles cut`);
  }
  if (m.lods) {
    await doc.transform(weld());
    fitTo = buildLods(doc, m.lods);
  } else {
    await doc.transform(weld(), simplify({ simplifier: MeshoptSimplifier, ratio: KEEP_RATIO, error: SIMPLIFY_ERROR }));
  }
  // Fitted to the closest level, which the others follow.
  const fit = unitLength(fitTo);
  if (m.raiseY) fit[13] += m.raiseY;
  for (const mesh of root.listMeshes()) transformMesh(mesh, fit);
  const px = m.texturePx ?? TEXTURE_PX;
  await doc.transform(
    textureCompress({ encoder: sharp, targetFormat: 'webp', resize: [px, px], quality: WEBP_QUALITY }),
    prune(),
    dedup(),
    quantize(),
    meshopt({ encoder: MeshoptEncoder, level: 'medium' }),
  );
  const target = join(out, `${id}.glb`);
  await io.write(target, doc);
  const counts = root.listMeshes().map((mesh) => `${mesh.getName() || 'mesh'} ${triangles(mesh)}`);
  console.log(`${target}: ${counts.join(', ')} triangles, ${(statSync(target).size / 1024).toFixed(0)} kB`);
}

await MeshoptEncoder.ready;
await MeshoptSimplifier.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder });
for (const [id, m] of Object.entries(MODELS)) await prepare(id, m, io);
