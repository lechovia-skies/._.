import { Group, LOD, type Mesh, type MeshStandardMaterial, type Object3D, Vector3 } from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import type { AircraftConfig } from '../../shared/data/aircraft/types.ts';
import { hasAfterburner } from '../../shared/data/weapons.ts';
import prizrakUrl from '../assets/models/prizrak.glb?url';
import cubUrl from '../assets/models/cub.glb?url';
import shadeUrl from '../assets/models/shade.glb?url';
import warthogUrl from '../assets/models/warthog.glb?url';
import { addEngines, type AircraftModel, parametricModel } from './aircraft-model.ts';
import { airframeModel } from './airframes/index.ts';
import type { CockpitFit } from './cockpit.ts';
import type { GearLeg } from './landing-gear.ts';
import type { LoadProgress } from './load-progress.ts';
import { propellerDisc } from './propellers.ts';
import { sentinelModel } from './sentinel-model.ts';

/**
 * How an imported model sits in its jet. tools/prepare-models.ts writes every model 1 long with the nose toward -z,
 * so these numbers are fractions of the aircraft length.
 */
export interface ModelFit {
  url: string;
  /** nozzle exit centres, where the afterburner flames start */
  nozzles: readonly (readonly [x: number, y: number, z: number])[];
  nozzleRadius: number;
  /** where the pilot sits, for the cockpit view (revision 34; measured off the models' canopies) */
  cockpit?: CockpitFit;
  /**
   * Levels of detail (revision 51): the model holds nodes `lod0`, `lod1`, … and level i + 1 takes over from level i
   * beyond lodLengths[i] aircraft lengths from the camera. A model without levels is drawn whole.
   */
  lodLengths?: readonly number[];
  /** turning propeller discs (revision 54): hub centres and the blade radius */
  propellers?: { hubs: readonly (readonly [x: number, y: number, z: number])[]; radius: number };
  /** gear legs in metres (revision 54), where the generic ones would not fit the model */
  gear?: readonly GearLeg[];
}

/** A level of detail keeps its place this share past its distance before handing back, so it does not flicker. */
const LOD_HYSTERESIS = 0.1;

/**
 * The owner's models (generated with Tripo; see CREDITS.md), keyed by aircraft id: the F-35A-inspired model flies as
 * the Shade and the Su-57-inspired one as the Prizrak (owner's choice, 2026-10-01), the A-10 as the A-10C
 * (revision 51) and the An-12 as itself (revision 54).
 */
export const IMPORTED_MODELS: Readonly<Record<string, ModelFit>> = {
  shade: {
    url: shadeUrl,
    nozzles: [[0, -0.045, 0.31]],
    nozzleRadius: 0.035,
    cockpit: { eye: [0, 0.0522, -0.2834], sillY: 0.0255, halfWidth: 0.0331, frontZ: -0.3694 },
  },
  prizrak: {
    url: prizrakUrl,
    nozzles: [
      [-0.088, -0.06, 0.49],
      [0.098, -0.06, 0.49],
    ],
    nozzleRadius: 0.04,
    cockpit: { eye: [0, 0.0458, -0.1915], sillY: 0.0308, halfWidth: 0.0259, frontZ: -0.2687 },
  },
  warthog: {
    url: warthogUrl,
    // The TF34s' exhausts, high on the rear fuselage between the wing and the tail; no afterburner flames.
    nozzles: [
      [-0.072, 0.04, 0.135],
      [0.072, 0.04, 0.135],
    ],
    nozzleRadius: 0.03,
    // Measured off the bubble canopy: the windscreen's foot, the sill where the canopy meets the fuselage, the eyes
    // under the canopy's crown.
    cockpit: { eye: [0, 0.068, -0.335], sillY: 0.045, halfWidth: 0.028, frontZ: -0.405 },
    // About 113,000 triangles close up, 23,000 from 2.5 lengths (40 m) and 5,700 from 10 (160 m).
    lodLengths: [2.5, 10],
  },
  cub: {
    url: cubUrl,
    // The four turboprops' exhausts at the back of the nacelles, under the wing; no flames.
    nozzles: [
      [-0.3, 0.084, 0.0],
      [-0.155, 0.084, 0.0],
      [0.155, 0.084, 0.0],
      [0.3, 0.084, 0.0],
    ],
    nozzleRadius: 0.02,
    // The flight deck behind the glazed nose: the windscreen's foot, the side windows' sill, the pilots' eyes.
    cockpit: { eye: [0, 0.065, -0.395], sillY: 0.047, halfWidth: 0.05, frontZ: -0.445 },
    // About 77,000 triangles close up, 15,000 from 2.5 lengths (83 m) and 3,900 from 10 (330 m).
    lodLengths: [2.5, 10],
    // The blades are cut out of the model (tools/prepare-models.ts) and drawn as turning discs, 4.5 m across.
    propellers: {
      hubs: [
        [-0.311, 0.076, -0.256],
        [-0.157, 0.068, -0.256],
        [0.157, 0.068, -0.256],
        [0.311, 0.076, -0.256],
      ],
      radius: 0.068,
    },
    // The model has no gear: a twin nose wheel under the flight deck and two tandem pairs in each side fairing.
    gear: [
      { x: 0, y: -0.9, z: -11.9, wheelR: 0.45, wheelW: 0.3, twin: true, fold: 'forward' },
      { x: -2.5, y: -1.0, z: 0, wheelR: 0.55, wheelW: 0.35, twin: true, fold: 'inward' },
      { x: -2.5, y: -1.0, z: 2, wheelR: 0.55, wheelW: 0.35, twin: true, fold: 'inward' },
      { x: 2.5, y: -1.0, z: 0, wheelR: 0.55, wheelW: 0.35, twin: true, fold: 'inward' },
      { x: 2.5, y: -1.0, z: 2, wheelR: 0.55, wheelW: 0.35, twin: true, fold: 'inward' },
    ],
  },
};

/** An imported model's own gear legs (revision 54), for a model drawn without gear that the generic legs do not fit. */
export function importedGear(id: string, fits: Readonly<Record<string, ModelFit>> = IMPORTED_MODELS): GearLeg[] | undefined {
  const gear = fits[id]?.gear;
  return gear ? [...gear] : undefined;
}

/** Loaded model scenes by aircraft id. An aircraft without one keeps the model generated from its data. */
export type AircraftMeshes = ReadonlyMap<string, Object3D>;

/** Never rejects: a model that fails to load is logged and left out, so its jet falls back to the generated model. */
export async function loadAircraftMeshes(
  fits: Readonly<Record<string, ModelFit>> = IMPORTED_MODELS,
  progress?: LoadProgress,
): Promise<AircraftMeshes> {
  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  const meshes = new Map<string, Object3D>();
  await Promise.all(
    Object.entries(fits).map(async ([id, fit]) => {
      try {
        const loading = loader.loadAsync(fit.url);
        const scene = (await (progress ? progress.track(loading) : loading)).scene;
        sharpenTextures(scene);
        meshes.set(id, scene);
      } catch (err) {
        console.error(`The ${id} model could not load; that jet uses the generated model.`, err);
      }
    }),
  );
  return meshes;
}

/**
 * Textures seen at a slant stay sharp (revision 49): glTF textures load with no anisotropic filtering, which blurs
 * the paint and panel detail on a jet seen from behind or below. three.js lowers this to what the card allows.
 */
export const MODEL_ANISOTROPY = 16;
export function sharpenTextures(scene: Object3D): void {
  scene.traverse((o) => {
    const material = (o as Mesh).material as MeshStandardMaterial | undefined;
    if (!material || Array.isArray(material)) return;
    for (const t of [material.map, material.normalMap, material.roughnessMap, material.metalnessMap, material.emissiveMap, material.aoMap]) {
      if (t) t.anisotropy = MODEL_ANISOTROPY;
    }
  });
}

/** A copy of a loaded model, as a three.js LOD when it holds levels of detail (distances in metres at this length). */
function importedBody(template: Object3D, fit: ModelFit, lengthM: number): Object3D {
  const lods = fit.lodLengths;
  const levels = lods ? [0, ...lods].map((_, i) => template.getObjectByName(`lod${i}`)) : [];
  if (!lods || levels.length === 0 || levels.some((l) => !l)) return template.clone();
  const lod = new LOD();
  levels.forEach((level, i) => lod.addLevel((level as Object3D).clone(), i === 0 ? 0 : lods[i - 1] * lengthM, LOD_HYSTERESIS));
  return lod;
}

/**
 * A copy of a loaded model at the jet's length, with nozzle exits and, for a jet that has them, afterburners like the
 * generated model's.
 */
export function buildImportedModel(template: Object3D, fit: ModelFit, lengthM: number, afterburner = true): AircraftModel {
  const root = new Group();
  const body = importedBody(template, fit, lengthM);
  body.name = 'imported-body';
  body.scale.setScalar(lengthM);
  root.add(body);
  const exits = fit.nozzles.map(([x, y, z]) => new Vector3(x, y, z).multiplyScalar(lengthM));
  const c = fit.cockpit;
  if (c) {
    const cockpit: CockpitFit = { eye: [c.eye[0] * lengthM, c.eye[1] * lengthM, c.eye[2] * lengthM], sillY: c.sillY * lengthM, halfWidth: c.halfWidth * lengthM, frontZ: c.frontZ * lengthM };
    root.userData.cockpit = cockpit;
  }
  for (const [x, y, z] of fit.propellers?.hubs ?? []) {
    const disc = propellerDisc(fit.propellers!.radius * lengthM);
    disc.position.set(x, y, z).multiplyScalar(lengthM);
    root.add(disc);
  }
  return { root, ...addEngines(root, exits, fit.nozzleRadius * lengthM, afterburner) };
}

/**
 * The imported model when one is loaded for this aircraft, otherwise its real-type airframe (revision 31), otherwise
 * the model generated from its data.
 */
export function aircraftModelFor(
  config: AircraftConfig,
  meshes: AircraftMeshes,
  fits: Readonly<Record<string, ModelFit>> = IMPORTED_MODELS,
): AircraftModel {
  if (config.support) return sentinelModel(config);
  const template = meshes.get(config.id);
  const fit = fits[config.id];
  if (template && fit) return buildImportedModel(template, fit, config.visual.lengthM, hasAfterburner(config.physics));
  return airframeModel(config) ?? parametricModel(config);
}
