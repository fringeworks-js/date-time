import toParts from './toParts';

describe('toParts', () => {
  it('年・月に分ける', () => {
    expect(toParts(15)).toEqual({ years: 1, months: 3 });
    expect(toParts(0)).toEqual({ years: 0, months: 0 });
  });

  it('負の長さはどちらも負（-0 にしない）', () => {
    expect(toParts(-15)).toEqual({ years: -1, months: -3 });
    expect(Object.is(toParts(-12).months, 0)).toBe(true);
  });

  it('正しくない長さは RangeError', () => {
    expect(() => toParts(1.5)).toThrow(
      'Invalid YearMonthDuration: 1.5. Expected an integer of months.',
    );
  });
});
