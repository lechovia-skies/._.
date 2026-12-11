import type { AircraftConfig } from './types.ts';

/**
 * The A-10C Thunderbolt II (revision 51, the owner's model): the US close-support jet built round its gun. Its flight
 * model and numbers are the game's own, tuned for play from the real jet's (spec §9): two TF34 turbofans of 40.3 kN
 * without afterburners, a straight wing of 47 m², about 18 t with full tanks, the gun's ammunition and two AIM-9M.
 */
export const warthog: AircraftConfig = {
  id: 'warthog',
  name: 'A-10C',
  nickname: 'Thunderbolt II',
  team: 'usa',
  role: 'Attack aircraft',
  description:
    'Subsonic attack jet built round the 30 mm GAU-8/A, the deadliest gun in the sky, and armour that shrugs off hits. No afterburner and only two AIM-9M, but its shielded engines are hard for heat-seekers to see.',
  // An attack aircraft: its own ranges for power and drag (validate.ts).
  attack: true,
  physics: {
    massKg: 18000,
    wingAreaM2: 47,
    // No afterburners: the top of the throttle is the same military power.
    thrustMilN: 80600,
    thrustAbN: 80600,
    // The thick straight wing, the podded engines and the stores on eleven pylons: Mach 0.58 flat out at sea level.
    cd0: 0.07,
    // A wing of aspect ratio 6.5: little drag from lift, so it turns hard at low speed without bleeding much.
    k: 0.061,
    clAlpha: 5.0,
    alphaMaxDeg: 17,
    // No fly-by-wire: the pilot can pull past the stall (a gentle one).
    aoaLimiterDeg: 22,
    gMax: 7.3,
    gMin: -3,
    maxPitchRateDegS: 24,
    maxRollRateDegS: 125,
    maxYawRateDegS: 18,
    thrustVectoring: 0,
    fuelKg: 4990,
    departureResistance: 0.9,
  },
  sensors: {
    // No air-to-air radar: the targeting pod and the datalink find aircraft close ahead.
    radarRangeKm: 20,
    radarConeDeg: 30,
    stealth: 0,
    // The engines sit high, behind the wing, between the tailplane and the fins, and turbofans run cool.
    irSignature: 0.6,
    // The Scorpion helmet-mounted cueing system.
    helmetSight: true,
    twoSeat: false,
    sensorFusion: false,
  },
  // A-10C: the GAU-8/A with 1,174 rounds; two AIM-9M on one LAU-105 for self-defence; sixteen ALE-40 dispensers of
  // 30 cartridges in the wingtips and the gear pods, 480 in all, half flares and half chaff.
  stores: { cannon: 'GAU-8/A', cannonRounds: 1174, missiles: [{ missile: 'AIM-9M', count: 2 }], flares: 240, chaff: 240 },
  // The titanium tub round the pilot, doubled and redundant controls: it takes half as many hits again as a fighter.
  damage: { hitPoints: 150, hitRadiusM: 8 },
  visual: {
    lengthM: 16.26,
    // The owner's model at the real length spans a little less than the real 17.53 m.
    spanM: 16.0,
    fuselageRadiusM: 0.95,
    noseLengthFraction: 0.12,
    wingSweepDeg: 0,
    wingRootChordM: 3.3,
    wingTipChordM: 2.1,
    wingPositionFraction: 0.42,
    tail: 'twin',
    tailHeightM: 2.6,
    canards: false,
    engines: 2,
    colors: { primary: '#6b7175', secondary: '#5a6064', accent: '#2a2e31' },
    engineSpacingM: 2.5,
    intakes: 'side',
    wingShape: 'swept',
    tailSweepDeg: 15,
  },
  hudUnits: 'imperial',
  performance: {
    // The real jet: 381 kt (Mach 0.58) flat out at sea level.
    topSpeedMach11km: [0.7, 0.88],
    topSpeedMachSeaLevel: [0.54, 0.64],
    instantTurnDegS170: [17, 24],
    stallSpeedMs: [55, 72],
  },
};
