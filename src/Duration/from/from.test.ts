import { Temporal } from 'temporal-polyfill';
import { createRandom, randomInt, SAMPLE_COUNT } from '../../../test/random';
import from from './from';

describe('from', () => {
  it('安全な整数はそのままミリ秒', () => {
    expect(from(5400)).toBe(5400);
    expect(from(-1)).toBe(-1);
  });

  it('ISO 8601 の文字列を読む（1日は24時間）', () => {
    expect(from('PT1H30M')).toBe(5_400_000);
    expect(from('P3D')).toBe(259_200_000);
    expect(from('P1W')).toBe(604_800_000);
    expect(from('-PT1H')).toBe(-3_600_000);
    expect(from('+PT1M')).toBe(60_000);
    expect(from('PT0S')).toBe(0);
    expect(from('P0Y0M1D')).toBe(86_400_000);
  });

  it('秒の小数はミリ秒にし、より細かい値は 0 の方へ切り捨てる', () => {
    expect(from('PT9.58S')).toBe(9580);
    expect(from('PT0.005S')).toBe(5);
    expect(from('PT1.9999S')).toBe(1999);
    expect(from('-PT1.9999S')).toBe(-1999);
    expect(from('-PT0.0005S')).toBe(0);
  });

  it('オブジェクトと Temporal の Duration を受け付ける（符号が混ざってもよい）', () => {
    expect(from({ hours: 1, minutes: 30 })).toBe(5_400_000);
    expect(from({ hours: 1, minutes: -30 })).toBe(1_800_000);
    expect(from({ seconds: 1, milliseconds: 1999 })).toBe(2999);
    expect(from({ milliseconds: -1500 })).toBe(-1500);
    expect(from({ milliseconds: 1, microseconds: 1999 })).toBe(2);
    expect(from({ nanoseconds: -1_999_999 })).toBe(-1);
    expect(from({})).toBe(0);
    expect(from(Temporal.Duration.from('PT1H30M'))).toBe(5_400_000);
  });

  it('Temporal の Duration.total と同じ（抜き取り）', () => {
    const random = createRandom(601);
    for (let index = 0; index < SAMPLE_COUNT; index += 1) {
      const sign = random() < 0.5 ? -1 : 1;
      const duration = Temporal.Duration.from({
        weeks: sign * randomInt(random, 0, 100),
        days: sign * randomInt(random, 0, 100),
        hours: sign * randomInt(random, 0, 100),
        minutes: sign * randomInt(random, 0, 100),
        seconds: sign * randomInt(random, 0, 100),
        milliseconds: sign * randomInt(random, 0, 2000),
        microseconds: sign * randomInt(random, 0, 2000),
      });
      const expected = Math.trunc(
        duration.total({
          unit: 'millisecond',
          relativeTo: Temporal.PlainDateTime.from('2026-01-01'),
        }),
      );
      expect(from(duration)).toBe(expected === 0 ? 0 : expected);
      expect(from(duration.toString())).toBe(expected === 0 ? 0 : expected);
    }
  });

  it('年・月は 0 でなければ RangeError', () => {
    expect(() => from('P1M')).toThrow('pass { years, months } to add');
    expect(() => from({ months: 1 })).toThrow('pass { years, months } to add');
    expect(from({ years: 0, months: 0, hours: 1 })).toBe(3_600_000);
  });

  it.each([
    'PT1.5H',
    'PT1.5M',
    'P1.5D',
    'P',
    'PT',
    'pt1h',
    'PT1H30',
    '1H',
    'PT1,5S',
    'PT1.1234567890S',
  ])('ほかの形は RangeError（%s）', (value) => {
    expect(() => from(value)).toThrow(RangeError);
  });

  it('整数でない数・プロパティ、安全な整数を超える長さは RangeError', () => {
    expect(() => from(1.5)).toThrow(RangeError);
    expect(() => from({ hours: 1.5 })).toThrow(RangeError);
    expect(() => from({ hours: '1' } as never)).toThrow(RangeError);
    expect(() => from('PT9007199254740992S')).toThrow(
      'within Number.MAX_SAFE_INTEGER',
    );
    expect(() => from({ weeks: Number.MAX_SAFE_INTEGER })).toThrow(RangeError);
    expect(() => from(null as never)).toThrow(RangeError);
  });
});
