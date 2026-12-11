import { describe, expect, it } from 'vitest';
import { DEFAULT_BINDINGS } from '../input/bindings.ts';
import { takeoffHint } from './takeoff.ts';

describe('take-off hint (M4)', () => {
  it('names the rotation speed in the jet units and the keys the player uses', () => {
    const imperial = takeoffHint('mouse-aim', 'imperial', DEFAULT_BINDINGS, false);
    expect(imperial).toContain('170 KT');
    expect(imperial).toContain('mouse up');
    expect(takeoffHint('direct', 'metric', DEFAULT_BINDINGS, false)).toContain('310 KM/H');
    expect(takeoffHint('direct', 'metric', DEFAULT_BINDINGS, false)).toMatch(/hold S\b/);
    expect(takeoffHint('mouse-aim', 'imperial', DEFAULT_BINDINGS, true)).toContain('left stick');
    // Revision 39: the touch screen's throttle, stick and brake.
    expect(takeoffHint('mouse-aim', 'imperial', DEFAULT_BINDINGS, 'touch')).toBe('TAKE-OFF · throttle up to AB · above 170 KT raise the nose with the stick · hold BRAKE to stop');
  });

  it('asks a jet without an afterburner for full power (revision 51, A-10C)', () => {
    expect(takeoffHint('direct', 'imperial', DEFAULT_BINDINGS, false, false)).toContain('full power');
    expect(takeoffHint('direct', 'imperial', DEFAULT_BINDINGS, false, false)).not.toContain('afterburner');
    expect(takeoffHint('mouse-aim', 'imperial', DEFAULT_BINDINGS, 'touch', false)).toContain('throttle up to MAX');
  });
});
