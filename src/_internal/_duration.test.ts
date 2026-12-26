import { readIsoDuration, roundSigned } from './_duration';

describe('readIsoDuration', () => {
  it('P だけ・T のあとが空の形は受け付けない', () => {
    expect(readIsoDuration('P')).toBeUndefined();
    expect(readIsoDuration('P1DT')).toBeUndefined();
    expect(readIsoDuration('-P')).toBeUndefined();
  });

  it('各単位と符号を読む', () => {
    expect(readIsoDuration('-P1Y2M3W4DT5H6M7.8S')).toEqual({
      sign: -1,
      years: 1n,
      months: 2n,
      weeks: 3n,
      days: 4n,
      hours: 5n,
      minutes: 6n,
      seconds: 7n,
      milliseconds: 800n,
      hasFraction: true,
    });
    expect(readIsoDuration('PT0.0129S')).toMatchObject({ milliseconds: 12n });
    expect(readIsoDuration('PT1S')).toMatchObject({
      milliseconds: 0n,
      hasFraction: false,
    });
  });
});

describe('roundSigned', () => {
  it('負の数の floor・ceil は向きが入れ替わる', () => {
    expect(roundSigned(-5, 10, 'floor')).toBe(-10);
    expect(roundSigned(-5, 10, 'ceil')).toBe(0);
    expect(roundSigned(-5, 10, 'trunc')).toBe(0);
    expect(roundSigned(-5, 10, 'expand')).toBe(-10);
    expect(roundSigned(-5, 10, 'halfExpand')).toBe(-10);
    expect(roundSigned(-5, 10, 'halfEven')).toBe(0);
    expect(roundSigned(-15, 10, 'halfEven')).toBe(-20);
  });
});
