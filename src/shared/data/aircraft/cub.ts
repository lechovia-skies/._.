import type { AircraftConfig } from './types.ts';

/**
 * The An-12 Cub (revision 54, the owner's model): Russia's four-turboprop transport. Its flight model and numbers are
 * the game's own, tuned for play from the real aircraft's (spec §9.6): four AI-20 turboprops of about 3,100 kW, a high
 * straight wing of 121.7 m², about 46 t in the air, and a gunner in the tail turret with two 23 mm AM-23.
 */
export const cub: AircraftConfig = {
  id: 'cub',
  name: 'An-12',
  nickname: 'Cub',
  team: 'russia',
  role: 'Transport aircraft',
  description:
    'Four-turboprop transport: slow, heavy and tough, with plenty of flares. Its tail gunner fires two 23 mm cannon at any enemy behind it; in Strike it rolls bombs out of the cargo ramp.',
  // A transport: the support aircraft's ranges for size and agility (validate.ts); pilots fly it, bots do not.
  transport: true,
  physics: {
    // Empty about 28 t; with fuel, crew, ammunition and some cargo about 46 t (61 t at most).
    massKg: 46000,
    wingAreaM2: 121.7,
    // Four turboprops and no afterburner: about 52 kN of static thrust each, which the propellers' constant power
    // turns into less and less above Mach 0.16 (`propellerMach`). It lifts off in about 1.4 km and tops out near
    // 680 km/h low and 700 km/h at 7.6 km.
    thrustMilN: 210000,
    thrustAbN: 210000,
    propellerMach: 0.16,
    // A clean straight wing of aspect ratio 11.9, four big nacelles and propellers.
    cd0: 0.025,
    k: 0.034,
    clAlpha: 5.2,
    alphaMaxDeg: 14,
    // No fly-by-wire: a heavy pull stalls it.
    aoaLimiterDeg: 16,
    gMax: 3,
    gMin: -1,
    maxPitchRateDegS: 9,
    maxRollRateDegS: 40,
    maxYawRateDegS: 6,
    thrustVectoring: 0,
    fuelKg: 10000,
    // Big and stable: it hardly ever spins.
    departureResistance: 0.95,
  },
  sensors: {
    // The RBP-3 navigation and bombing radar in the chin: no air-to-air radar to speak of.
    radarRangeKm: 25,
    radarConeDeg: 60,
    stealth: 0,
    // Four hot turboprop exhausts.
    irSignature: 1.4,
    helmetSight: false,
    // A crew of five: the navigator and the gunner keep a lookout.
    twoSeat: true,
    sensorFusion: false,
  },
  // The DB-65U tail turret: two AM-23 and 700 rounds (350 a gun). No missiles. Flare dispensers on the fuselage sides
  // and gear fairings (the An-12BK's 60 + 60 a side in the game).
  stores: {
    cannon: 'AM-23',
    cannonRounds: 700,
    turret: 'tail',
    missiles: [],
    flares: 120,
    chaff: 120,
    // Strike (§13.1): FAB-500s rolled out of the cargo ramp, as An-12s and An-26s have been used as improvised bombers.
    strike: { bomb: 'FAB-500M-62', bombs: 8, missiles: [] },
  },
  // Big and simple: it takes more hits than any fighter, and it is easy to hit.
  damage: { hitPoints: 250, hitRadiusM: 14 },
  visual: {
    lengthM: 33.1,
    // The owner's model at the real length spans more than the real 38.0 m.
    spanM: 42.1,
    fuselageRadiusM: 2.1,
    noseLengthFraction: 0.1,
    wingSweepDeg: 6,
    wingRootChordM: 4.7,
    wingTipChordM: 1.9,
    wingPositionFraction: 0.36,
    tail: 'single',
    tailHeightM: 5.5,
    canards: false,
    engines: 4,
    colors: { primary: '#9ea4a8', secondary: '#b8bdc0', accent: '#3a3f43' },
  },
  hudUnits: 'metric',
  performance: {
    topSpeedMach11km: [0.6, 0.78],
    topSpeedMachSeaLevel: [0.48, 0.62],
    instantTurnDegS170: [7, 11],
    stallSpeedMs: [60, 78],
  },
};
