import { Vector3 } from 'three';
import { describe, expect, it } from 'vitest';
import { CANNONS } from '../data/weapons.ts';
import { DEG } from '../math/units.ts';
import { createFlightState } from '../physics/flight-model.ts';
import { TAIL_GUN_AT, TAIL_GUN_CONE_DEG, TAIL_GUN_UP, TAIL_GUN_RANGE_M, tailGunAim, tailGunOrigin } from './tail-gunner.ts';

const spec = CANNONS['AM-23'];
const L = 33.1;
// Heading 0 flies toward -z: the tail points to +z.
const cub = createFlightState({ position: new Vector3(0, 3000, 0), headingRad: 0, speed: 150, throttle: 0.8 });
const enemy = (x: number, y: number, z: number, vel = new Vector3(0, 0, -160)) => ({ pos: new Vector3(x, y, z), vel });
const aim = (enemies: { pos: Vector3; vel: Vector3 }[]) => tailGunAim(cub, L, enemies, (e) => e, spec, 1, new Vector3());

describe('the tail gunner (revision 54)', () => {
  it('fires from the turret at the tail', () => {
    const o = tailGunOrigin(cub, L, new Vector3());
    expect(o.x).toBeCloseTo(0, 6);
    expect(o.y).toBeCloseTo(3000 + TAIL_GUN_UP * L, 6);
    expect(o.z).toBeCloseTo(TAIL_GUN_AT * L, 6);
  });

  it('leads an enemy behind, in range and inside the cone', () => {
    // Crossing to the right behind the tail: the gunner aims ahead of it, further right than where it is.
    const e = enemy(30, 3000, 400, new Vector3(100, 0, -150));
    const dir = aim([e])!;
    expect(dir).not.toBeNull();
    expect(dir.length()).toBeCloseTo(1, 6);
    expect(dir.z).toBeGreaterThan(0.9);
    expect(dir.x / dir.z).toBeGreaterThan(30 / (400 - TAIL_GUN_AT * L));
  });

  it('holds fire at an enemy ahead, beside, out of range or dead', () => {
    expect(aim([enemy(0, 3000, -400)])).toBeNull();
    const side = (TAIL_GUN_CONE_DEG + 10) * DEG;
    expect(aim([enemy(400 * Math.sin(side), 3000, 400 * Math.cos(side))])).toBeNull();
    expect(aim([enemy(0, 3000, TAIL_GUN_RANGE_M + 50)])).toBeNull();
    expect(tailGunAim(cub, L, [enemy(0, 3000, 400)], () => null, spec, 1, new Vector3())).toBeNull();
  });

  it('picks the nearest enemy behind', () => {
    const near = enemy(-200, 3000, 300);
    const far = enemy(200, 3000, 900);
    const dir = aim([far, near])!;
    expect(dir.x).toBeLessThan(0);
  });
});
