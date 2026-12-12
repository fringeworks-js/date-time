import type { Week } from '../types';
import compare from './compare';

describe('compare', () => {
  it('前なら -1、同じなら 0、後なら 1', () => {
    expect(compare('2026-W53' as Week, '2027-W01' as Week)).toBe(-1);
    expect(compare('2026-W49' as Week, '2026-W49' as Week)).toBe(0);
    expect(compare('2026-W50' as Week, '2026-W49' as Week)).toBe(1);
  });
});
