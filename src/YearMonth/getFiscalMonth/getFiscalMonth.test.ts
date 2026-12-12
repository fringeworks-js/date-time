import type { YearMonth } from '../types';
import getFiscalMonth from './getFiscalMonth';

describe('getFiscalMonth', () => {
  it('年度の何か月目か', () => {
    expect(getFiscalMonth('2026-04' as YearMonth)).toBe(1);
    expect(getFiscalMonth('2027-03' as YearMonth)).toBe(12);
    expect(getFiscalMonth('2026-12' as YearMonth, { startMonth: 1 })).toBe(12);
  });
});
