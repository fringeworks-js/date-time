import { Temporal } from 'temporal-polyfill';
import { createRandom, randomInt, SAMPLE_COUNT } from '../../../test/random';
import type { RoundingMode } from '../../types';
import round from './round';
import type { RoundOptions } from './types';

const MODES: RoundingMode[] = [
  'trunc',
  'expand',
  'floor',
  'ceil',
  'halfExpand',
  'halfEven',
];

const INCREMENTS = {
  hour: [1, 2, 3, 4, 6, 8, 12],
  minute: [1, 2, 3, 4, 5, 6, 10, 12, 15, 20, 30],
  second: [1, 2, 3, 4, 5, 6, 10, 12, 15, 20, 30],
  millisecond: [1, 2, 5, 8, 10, 100, 125, 250, 500],
} as const;

describe('round', () => {
  it('勤怠の15分単位の切り捨て', () => {
    expect(
      round((8 * 3600 + 14 * 60) * 1000, {
        unit: 'minute',
        increment: 15,
        mode: 'floor',
      }),
    ).toBe(8 * 3_600_000);
  });

  it('競技の記録を1/100秒単位にする', () => {
    expect(
      round(9587, { unit: 'millisecond', increment: 10, mode: 'floor' }),
    ).toBe(9580);
    expect(round(9587, { unit: 'second' })).toBe(10_000);
  });

  it('halfEven は長さ全体で偶数を数える', () => {
    expect(round(5_400_000, { unit: 'hour', mode: 'halfEven' })).toBe(7_200_000);
    expect(round(9_000_000, { unit: 'hour', mode: 'halfEven' })).toBe(7_200_000);
  });

  it('負の長さの floor は短い方、trunc は 0 の方', () => {
    expect(round(-5_400_000, { unit: 'hour', mode: 'floor' })).toBe(-7_200_000);
    expect(round(-5_400_000, { unit: 'hour', mode: 'trunc' })).toBe(-3_600_000);
    expect(Object.is(round(-60_000, { unit: 'hour', mode: 'trunc' }), 0)).toBe(
      true,
    );
  });

  it('Temporal の Duration.round と同じ（抜き取り）', () => {
    const random = createRandom(604);
    const units = ['hour', 'minute', 'second', 'millisecond'] as const;
    for (let index = 0; index < SAMPLE_COUNT; index += 1) {
      const milliseconds = randomInt(random, -1_000_000_000, 1_000_000_000);
      const unit = units[randomInt(random, 0, units.length - 1)] ?? 'second';
      const increments = INCREMENTS[unit];
      const options: RoundOptions = {
        unit,
        increment: increments[randomInt(random, 0, increments.length - 1)] ?? 1,
        mode: MODES[randomInt(random, 0, MODES.length - 1)] ?? 'trunc',
      };
      const expected = Temporal.Duration.from({ milliseconds })
        .round({
          largestUnit: 'hour',
          smallestUnit: unit,
          roundingIncrement: options.increment,
          roundingMode: options.mode,
        })
        .total('milliseconds');
      expect(round(milliseconds, options)).toBe(expected === 0 ? 0 : expected);
    }
  });

  it('正しくない長さ・オプションは RangeError', () => {
    expect(() => round(1.5, { unit: 'minute' })).toThrow(RangeError);
    expect(() => round(60, { unit: 'minute', increment: 7 })).toThrow(
      RangeError,
    );
    expect(() => round(60, { unit: 'millisecond', increment: 1000 })).toThrow(
      'an integer that divides 1000 and is less than it',
    );
    expect(() => round(60, { unit: 'day' as 'hour' })).toThrow(
      "Expected 'hour', 'minute', 'second' or 'millisecond'.",
    );
  });
});
