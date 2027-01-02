import { Temporal } from 'temporal-polyfill';
import { createRandom, randomInt, SAMPLE_COUNT } from '../../../test/random';
import type { CalendarDate } from '../../CalendarDate/types';
import type { RoundingMode } from '../../types';
import toParts from '../toParts';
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

const DAY = 86_400_000;

describe('round（日〜年）', () => {
  it('日・週に丸める', () => {
    expect(round(1.5 * DAY, { unit: 'day' })).toBe(2 * DAY);
    expect(round(1.5 * DAY - 1, { unit: 'day' })).toBe(DAY);
    expect(round(10 * DAY, { unit: 'week', mode: 'trunc' })).toBe(7 * DAY);
    expect(round(11 * DAY, { unit: 'week' })).toBe(14 * DAY);
  });

  it('起点があれば、実際の暦の区切りの真ん中を境にする', () => {
    const roundDays = (days: number, relativeTo: string) =>
      round(days * DAY, {
        unit: 'month',
        relativeTo: relativeTo as CalendarDate,
      }) / DAY;
    expect(roundDays(13, '2026-02-01')).toBe(0);
    expect(roundDays(14, '2026-02-01')).toBe(28);
    expect(roundDays(14, '2026-04-01')).toBe(0);
    expect(roundDays(15, '2026-04-01')).toBe(30);
    expect(roundDays(15, '2026-01-01')).toBe(0);
    expect(roundDays(16, '2026-01-01')).toBe(31);
    // 前へ数えるときは、前の月（12月）の日数を使う
    expect(roundDays(-16, '2026-01-01')).toBe(-31);
    expect(
      round(183 * DAY, {
        unit: 'year',
        relativeTo: '2026-01-01' as CalendarDate,
      }),
    ).toBe(365 * DAY);
  });

  it('起点が無ければ、決まった日数の区切りに丸める', () => {
    const roundDays = (
      days: number,
      options: Omit<RoundOptions, 'unit'> = {},
    ) => round(days * DAY, { unit: 'month', ...options }) / DAY;
    expect(roundDays(14)).toBe(0);
    expect(roundDays(15)).toBe(30);
    // 11か月（330日）の次の区切りは1年（365日）
    expect(roundDays(347)).toBe(330);
    expect(roundDays(348)).toBe(365);
    expect(roundDays(344, { monthOverflow: 'month' })).toBe(330);
    expect(roundDays(345, { monthOverflow: 'month' })).toBe(360);
    expect(roundDays(363, { monthOverflow: 'month' })).toBe(365);
    expect(roundDays(344, { monthOverflow: 'year' })).toBe(330);
    expect(roundDays(345, { monthOverflow: 'year' })).toBe(365);
    // 1年とみなす日数は、切り捨てでも1年の長さにする
    expect(roundDays(361, { monthOverflow: 'year', mode: 'trunc' })).toBe(365);
    expect(round(182 * DAY, { unit: 'year' })).toBe(0);
    expect(round(183 * DAY, { unit: 'year' })).toBe(365 * DAY);
    expect(Object.is(round(-DAY, { unit: 'year' }), 0)).toBe(true);
  });

  // 1件にまとめると、全体を同時に実行したときに制限時間を超えるので、数え方ごとに分ける
  it.each<[string, Omit<RoundOptions, 'unit' | 'mode'>]>([
    ['指定なし', {}],
    ["monthOverflow: 'month'", { monthOverflow: 'month' }],
    ["monthOverflow: 'year'", { monthOverflow: 'year' }],
    ['1年を12等分', { daysPerMonth: 365 / 12 }],
    ['平均の日数', { daysPerYear: 365.2425, daysPerMonth: 30.436875 }],
    ['起点あり', { relativeTo: '2024-01-31' as CalendarDate }],
  ])(
    '同じ数え方で分けると、丸めた単位より小さい単位は 0 になる（%s）',
    (_, count) => {
      for (const mode of MODES) {
        for (let days = -800; days <= 800; days += 1) {
          const duration = days * DAY + 1;
          const month = round(duration, { unit: 'month', mode, ...count });
          expect(round(month, { unit: 'month', mode, ...count })).toBe(month);
          expect(
            toParts(month, { largestUnit: 'year', ...count }),
          ).toMatchObject({ days: 0, hours: 0, milliseconds: 0 });
          const year = round(duration, { unit: 'year', mode, ...count });
          expect(
            toParts(year, { largestUnit: 'year', ...count }),
          ).toMatchObject({ months: 0, days: 0, milliseconds: 0 });
        }
      }
    },
  );

  it('日以上の刻みは 1 だけ', () => {
    expect(round(DAY, { unit: 'month', increment: 1 })).toBe(0);
    expect(() => round(DAY, { unit: 'month', increment: 3 })).toThrow(
      "Expected 1 for 'month'.",
    );
  });
});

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
    expect(round(5_400_000, { unit: 'hour', mode: 'halfEven' })).toBe(
      7_200_000,
    );
    expect(round(9_000_000, { unit: 'hour', mode: 'halfEven' })).toBe(
      7_200_000,
    );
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
    expect(() => round(60, { unit: 'decade' as 'hour' })).toThrow(
      "Expected 'year', 'month', 'week', 'day', 'hour', 'minute', 'second' or 'millisecond'.",
    );
  });
});
