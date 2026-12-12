import toFiscalQuarter from '../../YearMonth/toFiscalQuarter/toFiscalQuarter';
import type { YearMonth } from '../../YearMonth/types';
import fromYearMonth from './fromYearMonth';

describe('fromYearMonth', () => {
  it('年月がどの四半期かを返し、YearMonth.toFiscalQuarter と同じ', () => {
    for (let month = 1; month <= 12; month += 1) {
      const yearMonth = `2026-${String(month).padStart(2, '0')}` as YearMonth;
      for (const startMonth of [1, 4, 10] as const) {
        expect(fromYearMonth(yearMonth, { startMonth })).toBe(
          toFiscalQuarter(yearMonth, { startMonth }),
        );
      }
    }
    expect(fromYearMonth('2026-12' as YearMonth)).toBe('2026-Q3');
  });
});
