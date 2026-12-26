import { Temporal } from 'temporal-polyfill';
import { createRandom, randomInt, SAMPLE_COUNT } from '../../../test/random';
import toParts from './toParts';
import type { LargestUnit, Parts, ToPartsOptions } from './types';

describe('toParts', () => {
  it('デフォルトは時まで（0 の単位も含める）', () => {
    expect(toParts(5_400_000)).toEqual({
      hours: 1,
      minutes: 30,
      seconds: 0,
      milliseconds: 0,
    });
    expect(toParts(577_800_000)).toEqual({
      hours: 160,
      minutes: 30,
      seconds: 0,
      milliseconds: 0,
    });
  });

  it('largestUnit で日・週に分ける', () => {
    expect(toParts(90_061_001, { largestUnit: 'day' })).toEqual({
      days: 1,
      hours: 1,
      minutes: 1,
      seconds: 1,
      milliseconds: 1,
    });
    expect(toParts(694_861_001, { largestUnit: 'week' })).toEqual({
      weeks: 1,
      days: 1,
      hours: 1,
      minutes: 1,
      seconds: 1,
      milliseconds: 1,
    });
  });

  it('largestUnit が分・秒・ミリ秒なら、それより上に繰り上げない', () => {
    expect(toParts(7_530_580, { largestUnit: 'minute' })).toEqual({
      minutes: 125,
      seconds: 30,
      milliseconds: 580,
    });
    expect(toParts(8_520_000, { largestUnit: 'minute' })).toEqual({
      minutes: 142,
      seconds: 0,
      milliseconds: 0,
    });
    expect(toParts(7_530_580, { largestUnit: 'second' })).toEqual({
      seconds: 7530,
      milliseconds: 580,
    });
    expect(toParts(9580, { largestUnit: 'millisecond' })).toEqual({
      milliseconds: 9580,
    });
    expect(toParts(0, { largestUnit: 'minute' })).toEqual({
      minutes: 0,
      seconds: 0,
      milliseconds: 0,
    });
    expect(toParts(-7_530_580, { largestUnit: 'minute' })).toEqual({
      minutes: -125,
      seconds: -30,
      milliseconds: -580,
    });
  });

  it('largestUnit が undefined なら、指定しないのと同じ', () => {
    expect(toParts(5400, { largestUnit: undefined })).toEqual(
      toParts(5400),
    );
  });

  it('戻り値の型は largestUnit で決まる', () => {
    expectTypeOf(toParts(0)).toEqualTypeOf<Parts>();
    expectTypeOf(toParts(0, {})).toEqualTypeOf<Parts>();
    expectTypeOf(toParts(0, { largestUnit: 'week' })).toEqualTypeOf<Parts>();
    expectTypeOf(toParts(0, { largestUnit: 'minute' })).toEqualTypeOf<{
      minutes: number;
      seconds: number;
      milliseconds: number;
    }>();
    expectTypeOf(toParts(0, { largestUnit: 'second' })).toEqualTypeOf<{
      seconds: number;
      milliseconds: number;
    }>();
    expectTypeOf(toParts(0, { largestUnit: 'millisecond' })).toEqualTypeOf<{
      milliseconds: number;
    }>();
    // 単位を渡さない ToPartsOptions は、時・日・週のまま（hours が必ずある）
    const options: ToPartsOptions = { largestUnit: 'day' };
    expectTypeOf(toParts(0, options).hours).toEqualTypeOf<number>();
  });

  it('負の長さはすべての部分が負（-0 にしない）', () => {
    const parts = toParts(-5_400_000);
    expect(parts).toEqual({
      hours: -1,
      minutes: -30,
      seconds: 0,
      milliseconds: 0,
    });
    expect(Object.is(parts.seconds, 0)).toBe(true);
  });

  it('Temporal の round({ largestUnit }) と同じ（抜き取り）', () => {
    const random = createRandom(603);
    const units = [
      'millisecond',
      'second',
      'minute',
      'hour',
      'day',
      'week',
    ] as const;
    for (let index = 0; index < SAMPLE_COUNT; index += 1) {
      const milliseconds = randomInt(random, -5_000_000_000, 5_000_000_000);
      const largestUnit = units[randomInt(random, 0, units.length - 1)] ?? 'hour';
      const options: ToPartsOptions<LargestUnit> = { largestUnit };
      const expected = Temporal.Duration.from({ milliseconds }).round({
        largestUnit,
        relativeTo: Temporal.PlainDateTime.from('2026-01-01'),
      });
      const parts: Partial<Parts> = toParts(milliseconds, options);
      expect(parts.hours ?? 0).toBe(expected.hours);
      expect(parts.minutes ?? 0).toBe(expected.minutes);
      expect(parts.seconds ?? 0).toBe(expected.seconds);
      expect(parts.milliseconds).toBe(expected.milliseconds);
      expect(parts.days ?? 0).toBe(expected.days);
      expect(parts.weeks ?? 0).toBe(expected.weeks);
    }
  });

  it('Intl.DurationFormat にそのまま渡せる', () => {
    const DurationFormat = (
      Intl as unknown as {
        DurationFormat?: new (
          locale: string,
          options: { style: string; hoursDisplay?: string },
        ) => { format: (value: object) => string };
      }
    ).DurationFormat;
    if (DurationFormat) {
      expect(
        new DurationFormat('ja-JP', { style: 'digital' }).format(
          toParts(577_800_000),
        ),
      ).toBe('160:30:00');
      expect(
        new DurationFormat('ja-JP', {
          style: 'digital',
          hoursDisplay: 'auto',
        }).format(toParts(7_530_000, { largestUnit: 'minute' })),
      ).toBe('125:30');
      expect(
        new DurationFormat('ja-JP', {
          style: 'digital',
          hoursDisplay: 'auto',
        }).format(toParts(7_530_580, { largestUnit: 'minute' })),
      ).toBe('125:30.58');
    }
  });

  it('正しくない長さ・オプションは RangeError', () => {
    expect(() => toParts(1.5)).toThrow(
      'Invalid Duration: 1.5. Expected an integer of milliseconds.',
    );
    expect(() =>
      toParts(60, { largestUnit: 'month' as unknown as 'hour' }),
    ).toThrow(
      "Invalid largestUnit: \"month\". Expected 'millisecond', 'second', 'minute', 'hour', 'day' or 'week'.",
    );
  });
});
