import toYearMonth from './toYearMonth';

describe('toYearMonth', () => {
  it('年度の何か月目かの年月', () => {
    expect(toYearMonth(2026, 1)).toBe('2026-04');
    expect(toYearMonth(2026, 12)).toBe('2027-03');
    expect(toYearMonth(2027, 1, { naming: 'endYear' })).toBe('2026-04');
    expect(toYearMonth(2026, 1, { startMonth: 1 })).toBe('2026-01');
  });

  it('正しくない月は RangeError', () => {
    expect(() => toYearMonth(2026, 13)).toThrow(
      'Invalid fiscalMonth: 13. Expected an integer from 1 to 12.',
    );
  });
});
