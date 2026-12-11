import { describe, expect, it } from 'vitest';
import { getAircraft } from '../data/aircraft/registry.ts';
import { SPAWN_SPEED, SUBSONIC_SPAWN_SPEED, spawnSpeed } from './spawns.ts';

describe('air starts', () => {
  it('start the fighters at 250 m/s and the A-10C, which has no afterburner, at its cruise (revision 51)', () => {
    expect(spawnSpeed(getAircraft('kestrel').physics)).toBe(SPAWN_SPEED);
    expect(spawnSpeed(getAircraft('warthog').physics)).toBe(SUBSONIC_SPAWN_SPEED);
    expect(SUBSONIC_SPAWN_SPEED).toBeLessThan(SPAWN_SPEED);
  });
});
