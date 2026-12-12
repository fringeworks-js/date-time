import from from './from';

describe('from', () => {
  it('四半期の文字列はそのまま返す', () => {
    expect(from('2026-Q1')).toBe('2026-Q1');
  });

  it('{ fiscalYear, quarter } を四半期にする', () => {
    expect(from({ fiscalYear: 2026, quarter: 3 })).toBe('2026-Q3');
  });

  it('年月・日付・日時はどの四半期かを返す（デフォルトは4月始まり）', () => {
    expect(from('2026-04')).toBe('2026-Q1');
    expect(from('2026-01-15')).toBe('2025-Q4');
    expect(from('2026-01-15', { startMonth: 1 })).toBe('2026-Q1');
    expect(from('2026-06-30T23:59')).toBe('2026-Q1');
  });

  it('closingDay・naming を考える', () => {
    expect(from('2026-06-25', { closingDay: 20 })).toBe('2026-Q2');
    expect(from('2026-04', { naming: 'endYear' })).toBe('2027-Q1');
  });

  it('正しくない値は RangeError', () => {
    expect(() => from('2026-Q5')).toThrow(
      'Invalid FiscalQuarter: "2026-Q5". Expected "YYYY-Qn" (years 0001-9999).',
    );
    expect(() => from({ fiscalYear: 2026, quarter: 5 })).toThrow(RangeError);
    expect(() => from({ fiscalYear: 0, quarter: 1 })).toThrow(RangeError);
    expect(() => from('0001-01')).toThrow(
      'The resulting FiscalQuarter is out of range.',
    );
  });
});
