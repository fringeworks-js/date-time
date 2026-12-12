import add from './add';

describe('add', () => {
  it('年を足し引きする', () => {
    expect(add(2026, { years: 1 })).toBe(2027);
    expect(add(2026, { years: -26 })).toBe(2000);
    expect(add(2026, {})).toBe(2026);
  });

  it('1〜9999 年を外れたら RangeError', () => {
    expect(() => add(9999, { years: 1 })).toThrow(
      'The resulting Year is out of range.',
    );
    expect(() => add(1, { years: -1 })).toThrow(RangeError);
    expect(() => add(2026, { years: 0.5 })).toThrow(RangeError);
  });
});
