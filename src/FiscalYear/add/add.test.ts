import add from './add';

describe('add', () => {
  it('年度を足し引きし、1〜9999 を外れたら RangeError', () => {
    expect(add(2026, { years: -1 })).toBe(2025);
    expect(() => add(9999, { years: 1 })).toThrow(
      'The resulting FiscalYear is out of range.',
    );
  });
});
