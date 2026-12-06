import { ShaderChunk } from 'three';
import { describe, expect, it } from 'vitest';
import { densityAtHeight, HAZE_SCALE_M, hazeThinning, installHeightHaze } from './height-haze.ts';

describe('haze that thins with height (revision 50)', () => {
  it('is as thick as before along the ground and thins with height', () => {
    expect(hazeThinning(0, 0)).toBeCloseTo(1, 9);
    expect(hazeThinning(HAZE_SCALE_M, HAZE_SCALE_M)).toBeCloseTo(Math.exp(-1), 9);
    // Looking down from 5 km at the ground: the mean of the air in between, the same both ways.
    const down = hazeThinning(5000, 0);
    expect(down).toBeCloseTo(hazeThinning(0, 5000), 9);
    expect(down).toBeGreaterThan(Math.exp(-5000 / HAZE_SCALE_M));
    expect(down).toBeLessThan(0.5);
    // Nearly level lines of sight match the level formula.
    expect(hazeThinning(3000, 3000.5)).toBeCloseTo(hazeThinning(3000, 3000), 3);
    // Below sea level counts as sea level.
    expect(hazeThinning(-50, -10)).toBeCloseTo(1, 9);
  });

  it('gives effects at the camera height the matching density, and keeps cloud white-out whole', () => {
    expect(densityAtHeight(2e-5, 0)).toBeCloseTo(2e-5, 12);
    expect(densityAtHeight(2e-5, 4000)).toBeCloseTo(2e-5 * Math.exp(-1), 12);
    expect(densityAtHeight(-5e-3, 4000)).toBe(5e-3);
  });

  it('replaces the fog chunks once', () => {
    installHeightHaze();
    installHeightHaze();
    expect(ShaderChunk.fog_vertex).toContain('vFogRise');
    expect(ShaderChunk.fog_fragment).toContain('hazeThin');
    expect(ShaderChunk.fog_pars_fragment).toContain('varying float vFogRise');
  });
});
