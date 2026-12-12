import { Temporal } from 'temporal-polyfill';
import { createRandom, randomInt, SAMPLE_COUNT } from '../../../test/random';
import toParts from './toParts';
import type { ToPartsOptions } from './types';

describe('toParts', () => {
  it('デフォルトは時まで（0 の単位も含める）', () => {
    expect(toParts(5400)).toEqual({ hours: 1, minutes: 30, seconds: 0 });
    expect(toParts(577_800)).toEqual({ hours: 160, minutes: 30, seconds: 0 });
  });

  it('largestUnit で日・週に分ける', () => {
    expect(toParts(90_061, { largestUnit: 'day' })).toEqual({
      days: 1,
      hours: 1,
      minutes: 1,
      seconds: 1,
    });
    expect(toParts(694_861, { largestUnit: 'week' })).toEqual({
      weeks: 1,
      days: 1,
      hours: 1,
      minutes: 1,
      seconds: 1,
    });
  });

  it('負の長さはすべての部分が負（-0 にしない）', () => {
    const parts = toParts(-5400);
    expect(parts).toEqual({ hours: -1, minutes: -30, seconds: 0 });
    expect(Object.is(parts.seconds, 0)).toBe(true);
  });

  it('Temporal の round({ largestUnit }) と同じ（抜き取り）', () => {
    const random = createRandom(603);
    const units = ['hour', 'day', 'week'] as const;
    for (let index = 0; index < SAMPLE_COUNT; index += 1) {
      const seconds = randomInt(random, -5_000_000, 5_000_000);
      const largestUnit = units[randomInt(random, 0, 2)] ?? 'hour';
      const options: ToPartsOptions = { largestUnit };
      const expected = Temporal.Duration.from({ seconds }).round({
        largestUnit,
        relativeTo: Temporal.PlainDateTime.from('2026-01-01'),
      });
      const parts = toParts(seconds, options);
      expect(parts.hours).toBe(expected.hours);
      expect(parts.minutes).toBe(expected.minutes);
      expect(parts.seconds).toBe(expected.seconds);
      expect(parts.days ?? 0).toBe(expected.days);
      expect(parts.weeks ?? 0).toBe(expected.weeks);
    }
  });

  it('Intl.DurationFormat にそのまま渡せる', () => {
    const DurationFormat = (
      Intl as unknown as {
        DurationFormat?: new (
          locale: string,
          options: { style: string },
        ) => { format: (value: object) => string };
      }
    ).DurationFormat;
    if (DurationFormat) {
      expect(
        new DurationFormat('ja-JP', { style: 'digital' }).format(
          toParts(577_800),
        ),
      ).toBe('160:30:00');
    }
  });

  it('正しくない長さ・オプションは RangeError', () => {
    expect(() => toParts(1.5)).toThrow(
      'Invalid Duration: 1.5. Expected an integer of seconds.',
    );
    expect(() =>
      toParts(60, { largestUnit: 'month' as unknown as 'hour' }),
    ).toThrow(
      "Invalid largestUnit: \"month\". Expected 'hour', 'day' or 'week'.",
    );
  });
});
