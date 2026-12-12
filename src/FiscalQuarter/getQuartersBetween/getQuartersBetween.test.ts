import type { FiscalQuarter } from '../types';
import getQuartersBetween from './getQuartersBetween';

const quarter = (value: string) => value as FiscalQuarter;

describe('getQuartersBetween', () => {
  it('四半期の差（end - start）', () => {
    expect(getQuartersBetween(quarter('2026-Q3'), quarter('2027-Q2'))).toBe(3);
    expect(getQuartersBetween(quarter('2027-Q2'), quarter('2026-Q3'))).toBe(-3);
  });
});
