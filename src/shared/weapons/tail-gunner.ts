import { Vector3 } from 'three';
import type { Quaternion } from 'three';
import type { CannonSpec } from '../data/weapons.ts';
import { DEG } from '../math/units.ts';
import { SEA_LEVEL_DENSITY } from '../physics/atmosphere.ts';
import { leadDirection } from './lead.ts';

/**
 * The tail gunner (revision 54, spec §9.6): a transport's turret is not the pilot's. Its gunner fires unbidden at the
 * nearest enemy inside a cone behind the tail and within range, leading it as the bots' guns do; the pilot's trigger
 * does nothing.
 */
export const TAIL_GUN_RANGE_M = 1200;
/** Half-angle of the turret's cone of fire about the tail. */
export const TAIL_GUN_CONE_DEG = 60;
/** Where the turret sits: this share of the aircraft's length behind its centre, and above it (under the An-12's fin). */
export const TAIL_GUN_AT = 0.49;
export const TAIL_GUN_UP = 0.1;

const COS_CONE = Math.cos(TAIL_GUN_CONE_DEG * DEG);
const tail = new Vector3();
const toTarget = new Vector3();
const origin = new Vector3();

export interface GunTarget {
  readonly pos: Vector3;
  readonly vel: Vector3;
}

interface GunPlatform {
  readonly pos: Vector3;
  readonly vel: Vector3;
  readonly quat: Quaternion;
}

/** The turret's muzzle in world space. */
export function tailGunOrigin(f: Pick<GunPlatform, 'pos' | 'quat'>, lengthM: number, out: Vector3): Vector3 {
  return out.set(0, TAIL_GUN_UP * lengthM, TAIL_GUN_AT * lengthM).applyQuaternion(f.quat).add(f.pos);
}

/**
 * Where the gunner fires: the firing solution on the nearest enemy in the cone and in range, written to `out`, or null
 * when nothing is there to shoot at. `locate` gives an enemy's position and velocity, or null to pass it over (the
 * dead, the own side).
 */
export function tailGunAim<T>(
  f: GunPlatform,
  lengthM: number,
  enemies: Iterable<T>,
  locate: (t: T) => GunTarget | null,
  spec: CannonSpec,
  density: number,
  out: Vector3,
): Vector3 | null {
  tailGunOrigin(f, lengthM, origin);
  tail.set(0, 0, 1).applyQuaternion(f.quat);
  let best: GunTarget | null = null;
  let bestRange = TAIL_GUN_RANGE_M;
  for (const e of enemies) {
    const t = locate(e);
    if (!t) continue;
    toTarget.subVectors(t.pos, origin);
    const range = toTarget.length();
    if (range > bestRange || range < 1) continue;
    if (toTarget.dot(tail) < COS_CONE * range) continue;
    best = t;
    bestRange = range;
  }
  if (!best) return null;
  leadDirection(origin, f.vel, best.pos, best.vel, spec.muzzleSpeedMs, (spec.dragPerM * density) / SEA_LEVEL_DENSITY, out);
  return out;
}
