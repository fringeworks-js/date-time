import toYearMonth from './toYearMonth';

describe('toYearMonth', () => {
  it('年のある月を年月にする', () => {
    expect(toYearMonth(2026, 12)).toBe('2026-12');
    expect(toYearMonth(1, 1)).toBe('0001-01');
  });

  it('正しくない年・月は RangeError', () => {
    expect(() => toYearMonth(2026, 13 as 12)).toThrow(
      'Invalid month: 13. Expected an integer from 1 to 12.',
    );
    expect(() => toYearMonth(0, 1)).toThrow(RangeError);
  });
});
