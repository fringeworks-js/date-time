import { Temporal } from 'temporal-polyfill';
import from from './from';

describe('from', () => {
  it('数はそのまま月', () => {
    expect(from(15)).toBe(15);
  });

  it('ISO 8601 の文字列を読む', () => {
    expect(from('P1Y3M')).toBe(15);
    expect(from('P15M')).toBe(15);
    expect(from('-P1Y')).toBe(-12);
    expect(from('P1Y0D')).toBe(12);
  });

  it('オブジェクトと Temporal の Duration を受け付ける', () => {
    expect(from({ years: 1, months: 3 })).toBe(15);
    expect(from({ years: 1, months: -3 })).toBe(9);
    expect(from({})).toBe(0);
    expect(from(Temporal.Duration.from('P1Y3M'))).toBe(15);
  });

  it('週〜秒は 0 でなければ RangeError', () => {
    expect(() => from('P1Y1D')).toThrow('use Duration');
    expect(() => from({ months: 1, days: 1 })).toThrow('use Duration');
    expect(() => from(Temporal.Duration.from('PT1H'))).toThrow('use Duration');
  });

  it.each(['P1.5Y', 'PT0.5S', 'P', '1Y', 'p1y'])(
    'ほかの形・小数は RangeError（%s）',
    (value) => {
      expect(() => from(value)).toThrow(RangeError);
    },
  );

  it('整数でない数・プロパティ、安全な整数を超える長さは RangeError', () => {
    expect(() => from(1.5)).toThrow(RangeError);
    expect(() => from({ months: 0.5 })).toThrow(RangeError);
    expect(() => from({ years: Number.MAX_SAFE_INTEGER })).toThrow(
      'within Number.MAX_SAFE_INTEGER',
    );
    expect(() => from(null as never)).toThrow(RangeError);
  });
});
