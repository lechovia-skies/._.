import { MAX_MISSILE_SLOTS } from '../loadout.ts';
import { BOMBS, CANNONS, MISSILES } from '../weapons.ts';
import type { AircraftConfig, MissileLoad, Range } from './types.ts';

type Check = [ok: boolean, message: string];

const inRange = (v: number, lo: number, hi: number) => Number.isFinite(v) && v >= lo && v <= hi;
const isColor = (s: string) => /^#[0-9a-f]{6}$/i.test(s);
const validRange = (r: Range) => Number.isFinite(r[0]) && Number.isFinite(r[1]) && r[0] < r[1];

/** Known missile types, each listed once, with a sensible count; infrared before radar (the HUD's order). */
function validMissiles(list: readonly MissileLoad[]): boolean {
  if (list.length > MAX_MISSILE_SLOTS) return false;
  const seen = new Set<string>();
  let radarSeen = false;
  for (const l of list) {
    const spec = MISSILES[l.missile];
    if (!spec || seen.has(l.missile) || !Number.isInteger(l.count) || !inRange(l.count, 1, 12)) return false;
    if (spec.guidance === 'radar') radarSeen = true;
    else if (radarSeen) return false;
    seen.add(l.missile);
  }
  return true;
}

/** Returns human-readable problems; an empty array means the config is valid. */
export function validateAircraftConfig(c: AircraftConfig): string[] {
  const p = c.physics;
  const s = c.sensors;
  const st = c.stores;
  const v = c.visual;
  const twr = p.thrustAbN / (p.massKg * 9.80665);
  // Support aircraft (M5) are big, slow radar planes: their own ranges for size, power, agility and toughness.
  // Transports (revision 54) are as big and slow.
  const transport = c.transport === true;
  const big = c.support === true || transport;
  // Attack aircraft (revision 51) are subsonic: less power for their weight and more drag than a fighter.
  const attack = c.attack === true;
  const twrRange = big ? '0.15..0.6 (support, transport)' : attack ? '0.3..0.8' : '0.8..1.4';
  const checks: Check[] = [
    [/^[a-z][a-z0-9-]*$/.test(c.id), 'id must be lowercase kebab-case'],
    [c.name.trim().length > 0, 'name must not be empty'],
    [big ? inRange(p.massKg, 20000, 200000) : inRange(p.massKg, 5000, 40000), 'physics.massKg must be 5000..40000 (support, transport 20000..200000)'],
    [big ? inRange(p.wingAreaM2, 50, 500) : inRange(p.wingAreaM2, 15, 100), 'physics.wingAreaM2 must be 15..100 (support, transport 50..500)'],
    [p.thrustMilN > 0, 'physics.thrustMilN must be > 0'],
    [p.thrustAbN >= p.thrustMilN, 'physics.thrustAbN must be >= thrustMilN'],
    [p.propellerMach === undefined || inRange(p.propellerMach, 0.1, 0.4), 'physics.propellerMach must be 0.1..0.4'],
    [p.propellerMach === undefined || p.thrustAbN === p.thrustMilN, 'a turboprop has no afterburner: physics.thrustAbN must equal thrustMilN'],
    [big ? inRange(twr, 0.15, 0.6) : attack ? inRange(twr, 0.3, 0.8) : inRange(twr, 0.8, 1.4), `physics.thrustAbN gives thrust/weight ${twr.toFixed(2)}, must be ${twrRange}`],
    [inRange(p.cd0, 0.012, attack ? 0.08 : 0.04), 'physics.cd0 must be 0.012..0.04 (attack 0.012..0.08)'],
    [!(big && attack), 'an aircraft is a support, transport or attack aircraft, not two of them'],
    [!(c.support === true && transport), 'an aircraft is a support, transport or attack aircraft, not two of them'],
    // A transport's long straight wing (aspect ratio about 12) makes little drag from lift.
    [inRange(p.k, big ? 0.03 : 0.05, 0.3), 'physics.k must be 0.05..0.3 (support, transport 0.03..0.3)'],
    [inRange(p.clAlpha, 2, 6), 'physics.clAlpha must be 2..6'],
    [inRange(p.alphaMaxDeg, 10, 40), 'physics.alphaMaxDeg must be 10..40'],
    [p.aoaLimiterDeg >= p.alphaMaxDeg && p.aoaLimiterDeg <= 45, 'physics.aoaLimiterDeg must be alphaMaxDeg..45'],
    [big ? inRange(p.gMax, 2, 4) : inRange(p.gMax, 6, 10), 'physics.gMax must be 6..10 (support, transport 2..4)'],
    [inRange(p.gMin, -4, -1), 'physics.gMin must be -4..-1'],
    [inRange(p.maxPitchRateDegS, big ? 3 : 10, 60), 'physics.maxPitchRateDegS must be 10..60 (support, transport 3..60)'],
    [inRange(p.maxRollRateDegS, big ? 15 : 60, 400), 'physics.maxRollRateDegS must be 60..400 (support, transport 15..400)'],
    [inRange(p.maxYawRateDegS, big ? 2 : 5, 60), 'physics.maxYawRateDegS must be 5..60 (support, transport 2..60)'],
    [inRange(p.thrustVectoring, 0, 1), 'physics.thrustVectoring must be 0..1'],
    [inRange(p.fuelKg / p.massKg, 0.1, 0.45), 'physics.fuelKg must be 10..45% of massKg'],
    [inRange(p.departureResistance, 0, 1), 'physics.departureResistance must be 0..1'],
    [inRange(s.radarRangeKm, 10, big ? 250 : 120), 'sensors.radarRangeKm must be 10..120 (support, transport 10..250)'],
    [inRange(s.radarConeDeg, 30, big ? 180 : 90), 'sensors.radarConeDeg must be 30..90 (support, transport 30..180)'],
    [inRange(s.stealth, 0, 1), 'sensors.stealth must be 0..1'],
    [inRange(s.irSignature, 0.3, 2), 'sensors.irSignature must be 0.3..2'],
    [Number.isInteger(st.cannonRounds) && inRange(st.cannonRounds, 0, 2000), 'stores.cannonRounds must be an integer 0..2000'],
    [st.cannon in CANNONS, 'stores.cannon must be a known gun'],
    [validMissiles(st.missiles), `stores.missiles must name known missiles once each, 1..12 of each, at most ${MAX_MISSILE_SLOTS} types`],
    [Number.isInteger(st.flares) && inRange(st.flares, 0, 300), 'stores.flares must be an integer 0..300'],
    [Number.isInteger(st.chaff) && inRange(st.chaff, 0, 300), 'stores.chaff must be an integer 0..300'],
    [
      !st.strike || (st.strike.bomb in BOMBS && Number.isInteger(st.strike.bombs) && inRange(st.strike.bombs, 1, 12) && validMissiles(st.strike.missiles)),
      'stores.strike must name a known bomb, 1..12 bombs and valid missiles',
    ],
    [big ? inRange(c.damage.hitPoints, 100, 1000) : inRange(c.damage.hitPoints, 40, 200), 'damage.hitPoints must be 40..200 (support, transport 100..1000)'],
    [inRange(c.damage.hitRadiusM, 3, big ? 30 : 12), 'damage.hitRadiusM must be 3..12 (support, transport 3..30)'],
    [v.lengthM > 0 && v.spanM > 0 && v.fuselageRadiusM > 0, 'visual dimensions must be > 0'],
    [inRange(v.noseLengthFraction, 0.05, 0.5), 'visual.noseLengthFraction must be 0.05..0.5'],
    [inRange(v.wingPositionFraction, 0.1, 0.8), 'visual.wingPositionFraction must be 0.1..0.8'],
    [v.wingTipChordM > 0 && v.wingRootChordM >= v.wingTipChordM, 'visual wing chords must satisfy root >= tip > 0'],
    [isColor(v.colors.primary), 'visual.colors.primary must be #rrggbb'],
    [isColor(v.colors.secondary), 'visual.colors.secondary must be #rrggbb'],
    [isColor(v.colors.accent), 'visual.colors.accent must be #rrggbb'],
    [validRange(c.performance.topSpeedMach11km), 'performance.topSpeedMach11km must be [min < max]'],
    [validRange(c.performance.topSpeedMachSeaLevel), 'performance.topSpeedMachSeaLevel must be [min < max]'],
    [validRange(c.performance.instantTurnDegS170), 'performance.instantTurnDegS170 must be [min < max]'],
    [validRange(c.performance.stallSpeedMs), 'performance.stallSpeedMs must be [min < max]'],
  ];
  return checks.filter(([ok]) => !ok).map(([, message]) => message);
}

export function assertValidAircraftConfig(c: AircraftConfig): void {
  const problems = validateAircraftConfig(c);
  if (problems.length > 0) {
    throw new Error(`Invalid aircraft config "${c.id}":\n- ${problems.join('\n- ')}`);
  }
}
