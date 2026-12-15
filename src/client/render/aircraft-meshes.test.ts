import { Box3, BoxGeometry, Group, Mesh, MeshStandardMaterial, Vector3 } from 'three';
import { describe, expect, it } from 'vitest';
import { kestrel } from '../../shared/data/aircraft/kestrel.ts';
import { prizrak } from '../../shared/data/aircraft/prizrak.ts';
import { getAircraft } from '../../shared/data/aircraft/registry.ts';
import { aircraftModelFor, buildImportedModel, IMPORTED_MODELS, importedGear, type ModelFit } from './aircraft-meshes.ts';
import { findPropellers, PROPELLER_RAD_PER_S, turnPropellers } from './propellers.ts';

/** A stand-in for a loaded model: a 1-long box, nose toward -z, like tools/prepare-models.ts writes. */
const template = () => new Mesh(new BoxGeometry(0.7, 0.2, 1), new MeshStandardMaterial());
const twinFit: ModelFit = { url: 'twin.glb', nozzles: [[-0.1, -0.05, 0.45], [0.1, -0.05, 0.45]], nozzleRadius: 0.04 };

describe('imported aircraft models', () => {
  it('scales the 1-long model to the aircraft length', () => {
    const body = buildImportedModel(template(), twinFit, prizrak.visual.lengthM).root.getObjectByName('imported-body');
    if (!body) throw new Error('no imported body');
    const size = new Box3().setFromObject(body).getSize(new Vector3());
    expect(size.z).toBeCloseTo(prizrak.visual.lengthM, 1);
    expect(size.x).toBeCloseTo(0.7 * prizrak.visual.lengthM, 1);
  });

  it('puts a nozzle exit with a hidden afterburner at each engine, in metres', () => {
    const model = buildImportedModel(template(), twinFit, 20);
    expect(model.nozzles).toHaveLength(2);
    expect(model.afterburners).toHaveLength(2);
    expect(model.nozzles[1].position.toArray()).toEqual([2, -1, 9]);
    expect(model.afterburners.every((f) => !f.visible)).toBe(true);
  });

  it('uses the loaded model for its aircraft, the drawn airframe for the real types and the generated model otherwise', () => {
    const meshes = new Map([['prizrak', template()]]);
    const fits = { prizrak: twinFit };
    const imported = aircraftModelFor(prizrak, meshes, fits).root;
    expect(imported.getObjectByName('imported-body')).toBeDefined();
    expect(imported.getObjectByName('fuselage')).toBeUndefined();
    expect(aircraftModelFor(kestrel, meshes, fits).root.getObjectByName('airframe')).toBeDefined();
    expect(aircraftModelFor(prizrak, new Map(), fits).root.getObjectByName('fuselage')).toBeDefined();
  });

  it('fits each bundled model to a known aircraft, with its nozzles at the back', () => {
    for (const [id, fit] of Object.entries(IMPORTED_MODELS)) {
      expect(getAircraft(id).id).toBe(id);
      expect(fit.nozzles).toHaveLength(getAircraft(id).visual.engines);
      const transport = getAircraft(id).transport === true;
      for (const [x, y, z] of fit.nozzles) {
        // The An-12's four turboprops (revision 54) sit out along the wing, their exhausts behind it at mid-length.
        expect(Math.abs(x)).toBeLessThan(transport ? 0.35 : 0.25);
        expect(Math.abs(y)).toBeLessThan(0.15);
        // The A-10C's nacelles sit over the rear fuselage, ahead of its tail (revision 51).
        expect(z).toBeGreaterThan(transport ? -0.1 : 0.1);
        expect(z).toBeLessThanOrEqual(0.5);
      }
      for (const [x, , z] of fit.propellers?.hubs ?? []) {
        expect(Math.abs(x)).toBeLessThan(0.5);
        expect(z).toBeLessThan(0);
      }
    }
  });

  it('gives the An-12 four turning propeller discs at its hubs and gear of its own (revision 54)', () => {
    const cub = getAircraft('cub');
    const model = buildImportedModel(new Group(), IMPORTED_MODELS.cub, cub.visual.lengthM, false);
    const props = findPropellers(model.root);
    expect(props).toHaveLength(4);
    expect(props.map((p) => Math.sign(p.position.x)).sort()).toEqual([-1, -1, 1, 1]);
    turnPropellers(props, 0.1);
    for (const p of props) expect(p.rotation.z).toBeCloseTo(0.1 * PROPELLER_RAD_PER_S, 6);
    expect(model.afterburners).toHaveLength(0);
    expect(importedGear('cub')).toHaveLength(5);
    expect(importedGear('warthog')).toBeUndefined();
  });
});
