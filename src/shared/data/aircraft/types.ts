import type { BombId, CannonId, MissileId } from '../weapons.ts';

export type TeamId = 'usa' | 'russia';
export type TailType = 'single' | 'twin' | 'twin-canted';
export type UnitSystem = 'imperial' | 'metric';
export type Range = readonly [min: number, max: number];

export interface AircraftPhysics {
  massKg: number;
  wingAreaM2: number;
  thrustMilN: number;
  thrustAbN: number;
  /** zero-lift drag coefficient (subsonic) */
  cd0: number;
  /** induced drag factor: CDi = k * CL^2 */
  k: number;
  /** lift-curve slope, per radian */
  clAlpha: number;
  /** angle of attack at maximum lift */
  alphaMaxDeg: number;
  /** fly-by-wire angle-of-attack limit (>= alphaMaxDeg; higher = can stall) */
  aoaLimiterDeg: number;
  gMax: number;
  gMin: number;
  maxPitchRateDegS: number;
  maxRollRateDegS: number;
  maxYawRateDegS: number;
  /** 0 = none, 1 = full 3-D thrust vectoring */
  thrustVectoring: number;
  /** internal fuel; part of massKg, which is the mass with full tanks (revision 16) */
  fuelKg: number;
  /** 0 … 1: how hard a stall at low speed turns into a spin, and how quickly the jet recovers (revision 16) */
  departureResistance: number;
  /**
   * Turboprops only (revision 54): the propellers give their full (static) thrust up to this Mach; above it their
   * constant power makes the thrust fall as propellerMach / Mach, and the engines burn far less fuel than a jet's.
   * Absent for jets.
   */
  propellerMach?: number;
}

export interface AircraftSensors {
  radarRangeKm: number;
  /** half-angle of the radar cone */
  radarConeDeg: number;
  /** 0 = conventional, 1 = invisible to radar */
  stealth: number;
  /** multiplier for infrared detectability */
  irSignature: number;
  helmetSight: boolean;
  twoSeat: boolean;
  sensorFusion: boolean;
}

/** One type of missile on a jet, and how many. */
export interface MissileLoad {
  missile: MissileId;
  count: number;
}

/**
 * What the jet carries (revision 30): the real jet's gun and rounds, its air-to-air missiles, flares and chaff. The
 * missiles are listed infrared first, then radar from the shortest-ranged; each type appears once.
 */
export interface AircraftStores {
  cannon: CannonId;
  cannonRounds: number;
  missiles: readonly MissileLoad[];
  flares: number;
  chaff: number;
  /** Strike attackers carry this instead: bombs, and missiles kept for self-defence; none if the jet never bombs */
  strike?: StrikeLoad;
  /**
   * where the gun is when it is not in the nose: 'tail', a turret a gunner fires by himself at enemies behind
   * (revision 54, the An-12); the pilot's trigger does nothing
   */
  turret?: 'tail';
}

export interface StrikeLoad {
  bomb: BombId;
  bombs: number;
  missiles: readonly MissileLoad[];
}

export interface AircraftDamage {
  hitPoints: number;
  hitRadiusM: number;
}

export interface AircraftVisual {
  lengthM: number;
  spanM: number;
  fuselageRadiusM: number;
  /** fraction of the length taken by the nose taper */
  noseLengthFraction: number;
  wingSweepDeg: number;
  wingRootChordM: number;
  wingTipChordM: number;
  /** wing root leading edge position, as a fraction of length from the nose */
  wingPositionFraction: number;
  tail: TailType;
  tailHeightM: number;
  canards: boolean;
  /** four for the An-12's turboprops (revision 54; only imported models have four) */
  engines: 1 | 2 | 4;
  colors: { primary: string; secondary: string; accent: string };
  /** distance between twin engine centrelines (default 1.25 × fuselage radius) */
  engineSpacingM?: number;
  /** chin: one intake under the nose; side: boxes beside the cockpit; caret: angled stealth intakes (default side) */
  intakes?: IntakeType;
  /** leading-edge root extensions blending the wing into the fuselage */
  lerx?: boolean;
  /** swept: trapezoid; delta: tip chord near zero; diamond: swept-forward trailing edge (default swept) */
  wingShape?: WingShape;
  /** fin leading-edge sweep (default 45°) */
  tailSweepDeg?: number;
}

export type IntakeType = 'chin' | 'side' | 'caret';
export type WingShape = 'swept' | 'delta' | 'diamond';

export interface PerformanceTargets {
  topSpeedMach11km: Range;
  topSpeedMachSeaLevel: Range;
  /** instantaneous turn rate at 170 m/s, 1 000 m, full aft stick */
  instantTurnDegS170: Range;
  /** 1 G level stall speed at sea level */
  stallSpeedMs: Range;
}

export interface AircraftConfig {
  id: string;
  /** the real type's designation, as the HUD and lists show it (revision 38): "F-16C" */
  name: string;
  /** its popular or NATO name, for the long form where there is room (revision 38): "Fighting Falcon" */
  nickname?: string;
  team: TeamId;
  role: string;
  description: string;
  physics: AircraftPhysics;
  sensors: AircraftSensors;
  stores: AircraftStores;
  damage: AircraftDamage;
  visual: AircraftVisual;
  hudUnits: UnitSystem;
  performance: PerformanceTargets;
  /** a support aircraft the mode flies (Team Objective's Sentinel, M5): never offered to pilots or bots */
  support?: boolean;
  /**
   * a subsonic attack aircraft (revision 51, the A-10C): turbofans without afterburners, a straight wing and draggy
   * stores, so its own ranges for power and drag; pilots and bots fly it like any other jet
   */
  attack?: boolean;
  /**
   * a transport aircraft (revision 54, the An-12): big, slow, four turboprops and no afterburner, so the support
   * aircraft's ranges for size and agility; pilots fly it, bots do not
   */
  transport?: boolean;
}
