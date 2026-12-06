import { describe, expect, it } from 'vitest';
import { cropMean, FIELD_BLOCK_M, FIELD_CROPS, FIELDS_GLSL } from './fields-glsl.ts';

describe('the field systems (revision 50)', () => {
  it('grows muted, natural crops, with a share of ploughed soil', () => {
    const total = FIELD_CROPS.reduce((s, c) => s + c.weight, 0);
    expect(total).toBeCloseTo(1, 6);
    const soil = FIELD_CROPS.filter((c) => c.soil).reduce((s, c) => s + c.weight, 0);
    expect(soil).toBeGreaterThan(0.15);
    expect(soil).toBeLessThan(0.4);
    for (const c of FIELD_CROPS) {
      // Linear colours of real farmland seen from the air: never brighter than about 0.35, never neon.
      expect(Math.max(...c.color)).toBeLessThan(0.35);
      expect(Math.max(...c.color) / Math.max(0.005, Math.min(...c.color))).toBeLessThan(3.5);
    }
    const m = cropMean();
    // On average olive: green a little above red, blue lowest.
    expect(m[1]).toBeGreaterThan(m[2]);
    expect(m[0]).toBeGreaterThan(m[2]);
  });

  it('hands the shader every crop, its odds and the mean', () => {
    expect(FIELD_BLOCK_M).toBeGreaterThan(500);
    expect(FIELDS_GLSL).toContain(`vec3 F_CROP[${FIELD_CROPS.length}]`);
    expect(FIELDS_GLSL).toContain('vec4 fieldColor(vec2 p, float px)');
    // The last threshold reaches 1, so every pick lands on a crop.
    expect(FIELDS_GLSL).toMatch(/F_UPTO\[\d+\] = float\[\d+\]\([^)]*1\.0000\)/);
  });
});
