import { Temporal } from 'temporal-polyfill';
import toIsoString from './toIsoString';

describe('toIsoString', () => {
  it('時までの ISO 8601 の文字列にする', () => {
    expect(toIsoString(5_400_000)).toBe('PT1H30M');
    expect(toIsoString(90_000_000)).toBe('PT25H');
    expect(toIsoString(3_601_000)).toBe('PT1H1S');
    expect(toIsoString(45_000)).toBe('PT45S');
    expect(toIsoString(0)).toBe('PT0S');
    expect(toIsoString(-5_400_000)).toBe('-PT1H30M');
  });

  it('ミリ秒は秒の小数にし、終わりの 0 を省く', () => {
    expect(toIsoString(9580)).toBe('PT9.58S');
    expect(toIsoString(5)).toBe('PT0.005S');
    expect(toIsoString(-60_100)).toBe('-PT1M0.1S');
  });

  it('Temporal で読むと同じ長さになる', () => {
    for (const milliseconds of [5_400_000, 90_000_000, -3_661_007, 59, 9580]) {
      expect(
        Temporal.Duration.from(toIsoString(milliseconds)).total('milliseconds'),
      ).toBe(milliseconds);
    }
  });

  it('正しくない長さは RangeError', () => {
    expect(() => toIsoString(0.5)).toThrow(RangeError);
  });
});
