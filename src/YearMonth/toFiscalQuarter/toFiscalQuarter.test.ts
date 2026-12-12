import type { YearMonth } from '../types';
import toFiscalQuarter from './toFiscalQuarter';

describe('toFiscalQuarter', () => {
  it('年月がどの四半期か', () => {
    expect(toFiscalQuarter('2026-04' as YearMonth)).toBe('2026-Q1');
    expect(toFiscalQuarter('2027-03' as YearMonth)).toBe('2026-Q4');
    expect(toFiscalQuarter('2027-03' as YearMonth, { naming: 'endYear' })).toBe(
      '2027-Q4',
    );
  });
});
