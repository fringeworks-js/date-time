import toFiscalQuarter from './toFiscalQuarter';

describe('toFiscalQuarter', () => {
  it('年度の第何四半期かを四半期にする', () => {
    expect(toFiscalQuarter(2026, 1)).toBe('2026-Q1');
    expect(toFiscalQuarter(1, 4)).toBe('0001-Q4');
  });

  it('正しくない番号は RangeError', () => {
    expect(() => toFiscalQuarter(2026, 5 as 4)).toThrow(RangeError);
  });
});
