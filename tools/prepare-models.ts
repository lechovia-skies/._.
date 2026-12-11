/**
 * Prepares the owner's aircraft models (generated with Tripo) for the game. Each model is turned into the game's
 * body frame (nose toward -z, y up, centred on its bounding box, exactly 1 long), simplified, given WebP textures and
 * meshopt-compressed geometry.
 *
 * The F-35A and Su-57 models (revision 7) were cut to about 25,000 triangles and 1024 px textures, from about 11 MB to
 * about 0.4 MB each. The A-10C (revision 51) keeps far more: three levels of detail in one file (lod0 for close up,
 * lod1 and lod2 for further out; aircraft-meshes.ts switches between them by distance) and 2048 px textures.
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
  for (const mesh of root.listMeshes()) transformMesh(mesh, bodyFrame(m.yawDeg, m.rollDeg));
  let fitTo: Node | Scene = root.listScenes()[0];
  if (m.lods) {
    await doc.transform(weld());
    fitTo = buildLods(doc, m.lods);
  } else {
    await doc.transform(weld(), simplify({ simplifier: MeshoptSimplifier, ratio: KEEP_RATIO, error: SIMPLIFY_ERROR }));
  }
  // Fitted to the closest level, which the others follow.
  const fit = unitLength(fitTo);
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
