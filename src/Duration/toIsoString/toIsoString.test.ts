import { Temporal } from 'temporal-polyfill';
import toIsoString from './toIsoString';

describe('toIsoString', () => {
  it('時までの ISO 8601 の文字列にする', () => {
    expect(toIsoString(5400)).toBe('PT1H30M');
    expect(toIsoString(90_000)).toBe('PT25H');
    expect(toIsoString(3601)).toBe('PT1H1S');
    expect(toIsoString(45)).toBe('PT45S');
    expect(toIsoString(0)).toBe('PT0S');
    expect(toIsoString(-5400)).toBe('-PT1H30M');
  });

  it('Temporal で読むと同じ長さになる', () => {
    for (const seconds of [5400, 90_000, -3661, 59]) {
      expect(
        Temporal.Duration.from(toIsoString(seconds)).total('seconds'),
      ).toBe(seconds);
    }
  });

  it('正しくない長さは RangeError', () => {
    expect(() => toIsoString(0.5)).toThrow(RangeError);
  });
});
