import type { FiscalQuarter } from '../types';
import getYearMonthRange from './getYearMonthRange';

describe('getYearMonthRange', () => {
  it('四半期の年月の範囲', () => {
    expect(getYearMonthRange('2026-Q1' as FiscalQuarter)).toEqual({
      start: '2026-04',
      end: '2026-06',
    });
    expect(
      getYearMonthRange('2027-Q1' as FiscalQuarter, { naming: 'endYear' }),
    ).toEqual({ start: '2026-04', end: '2026-06' });
  });
});
