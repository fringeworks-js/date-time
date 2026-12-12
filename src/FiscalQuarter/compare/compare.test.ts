import type { FiscalQuarter } from '../types';
import compare from './compare';

const quarter = (value: string) => value as FiscalQuarter;

describe('compare', () => {
  it('前なら -1、同じなら 0、後なら 1', () => {
    expect(compare(quarter('2026-Q4'), quarter('2027-Q1'))).toBe(-1);
    expect(compare(quarter('2026-Q1'), quarter('2026-Q1'))).toBe(0);
    expect(compare(quarter('2026-Q2'), quarter('2026-Q1'))).toBe(1);
  });
});
