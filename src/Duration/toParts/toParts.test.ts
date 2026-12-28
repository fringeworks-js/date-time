import { Temporal } from 'temporal-polyfill';
import { createRandom, randomInt, SAMPLE_COUNT } from '../../../test/random';
import { randomPlainDateTime } from '../../../test/randomDateTime';
import type { CalendarDate } from '../../CalendarDate/types';
import dateTimeAdd from '../../DateTime/add';
import type { DateTime } from '../../DateTime/types';
import between from '../between';
import toParts from './toParts';
import type { LargestUnit, Parts, ToPartsOptions } from './types';

const DAY = 86_400_000;

/**
 * 起点なしで年から分けた結果を、`[年, 月, 日]` にする
 */
const splitDays = (
  days: number,
  options: Omit<ToPartsOptions<'year'>, 'largestUnit'> = {},
) => {
  const parts = toParts(days * DAY, { ...options, largestUnit: 'year' });
  return [parts.years, parts.months, parts.days];
};

/**
 * 2つの日付の間を起点ありで分けた結果を、`[年, 月, 日]` にする
 */
const splitDates = (start: string, end: string) => {
  const relativeTo = start as CalendarDate;
  const parts = toParts(between(relativeTo, end as CalendarDate), {
    largestUnit: 'year',
    relativeTo,
  });
  return [parts.years, parts.months, parts.days];
};

describe('toParts（年・月。起点なし）', () => {
  it('デフォルトは1年365日・1か月30日で、12か月分の端数は日に残す', () => {
    expect(splitDays(29)).toEqual([0, 0, 29]);
    expect(splitDays(30)).toEqual([0, 1, 0]);
    expect(splitDays(90)).toEqual([0, 3, 0]);
    expect(splitDays(359)).toEqual([0, 11, 29]);
    expect(splitDays(360)).toEqual([0, 11, 30]);
    expect(splitDays(361)).toEqual([0, 11, 31]);
    expect(splitDays(364)).toEqual([0, 11, 34]);
    expect(splitDays(365)).toEqual([1, 0, 0]);
    expect(splitDays(400)).toEqual([1, 1, 5]);
    expect(splitDays(725)).toEqual([1, 11, 30]);
    expect(splitDays(730)).toEqual([2, 0, 0]);
  });

  it('monthOverflow で、12か月分の端数を入れる単位を選ぶ', () => {
    expect(splitDays(359, { monthOverflow: 'month' })).toEqual([0, 11, 29]);
    expect(splitDays(360, { monthOverflow: 'month' })).toEqual([0, 12, 0]);
    expect(splitDays(361, { monthOverflow: 'month' })).toEqual([0, 12, 1]);
    expect(splitDays(364, { monthOverflow: 'month' })).toEqual([0, 12, 4]);
    expect(splitDays(365, { monthOverflow: 'month' })).toEqual([1, 0, 0]);

    expect(splitDays(359, { monthOverflow: 'year' })).toEqual([0, 11, 29]);
    expect(splitDays(360, { monthOverflow: 'year' })).toEqual([1, 0, 0]);
    expect(splitDays(364, { monthOverflow: 'year' })).toEqual([1, 0, 0]);
    expect(splitDays(365, { monthOverflow: 'year' })).toEqual([1, 0, 0]);
    expect(splitDays(725, { monthOverflow: 'year' })).toEqual([2, 0, 0]);
  });

  it('monthOverflow が year なら、日より細かい端数も捨てる', () => {
    expect(
      toParts(361 * DAY + 3_600_001, {
        largestUnit: 'year',
        monthOverflow: 'year',
      }),
    ).toEqual({
      years: 1,
      months: 0,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      milliseconds: 0,
    });
  });

  it('daysPerMonth が小数なら、区切りを日に丸める（1年を12等分）', () => {
    const daysPerMonth = 365 / 12;
    expect(splitDays(30, { daysPerMonth })).toEqual([0, 1, 0]);
    expect(splitDays(60, { daysPerMonth })).toEqual([0, 1, 30]);
    expect(splitDays(61, { daysPerMonth })).toEqual([0, 2, 0]);
    expect(splitDays(90, { daysPerMonth })).toEqual([0, 2, 29]);
    expect(splitDays(180, { daysPerMonth })).toEqual([0, 5, 28]);
    expect(splitDays(361, { daysPerMonth })).toEqual([0, 11, 26]);
    expect(splitDays(364, { daysPerMonth })).toEqual([0, 11, 29]);
    expect(splitDays(365, { daysPerMonth })).toEqual([1, 0, 0]);
  });

  it('daysPerYear を変えられる', () => {
    expect(splitDays(360, { daysPerYear: 360 })).toEqual([1, 0, 0]);
    expect(splitDays(365, { daysPerYear: 360 })).toEqual([1, 0, 5]);
    expect(splitDays(3650, { daysPerYear: 360 })).toEqual([10, 1, 20]);
    expect(splitDays(1461, { daysPerYear: 365.25 })).toEqual([4, 0, 0]);
    expect(splitDays(1460, { daysPerYear: 365.25 })[0]).toBe(3);
  });

  it('不正な日数は、デフォルトにする', () => {
    for (const days of [0, -30, 0.5, Number.NaN, Infinity, undefined]) {
      expect(splitDays(400, { daysPerYear: days, daysPerMonth: days })).toEqual(
        [1, 1, 5],
      );
    }
  });

  it('日数が増えて、結果が前に戻ることは無い', () => {
    const cases: Omit<ToPartsOptions<'year'>, 'largestUnit'>[] = [
      {},
      { monthOverflow: 'month' },
      { monthOverflow: 'year' },
      { daysPerMonth: 365 / 12 },
      { daysPerYear: 365.2425, daysPerMonth: 30.436875 },
    ];
    for (const options of cases) {
      let previous = [0, 0, 0];
      for (let days = 0; days <= 1500; days += 1) {
        const current = splitDays(days, options);
        expect(current.every((part) => part! >= 0)).toBe(true);
        const difference =
          current[0]! - previous[0]! ||
          current[1]! - previous[1]! ||
          current[2]! - previous[2]!;
        expect(difference).toBeGreaterThanOrEqual(0);
        previous = current;
      }
    }
  });

  it('largestUnit が month なら、年に繰り上げない', () => {
    expect(toParts(545 * DAY + 3_600_000, { largestUnit: 'month' })).toEqual({
      months: 18,
      days: 5,
      hours: 1,
      minutes: 0,
      seconds: 0,
      milliseconds: 0,
    });
  });

  it('負の長さはすべての部分が負', () => {
    expect(splitDays(-400)).toEqual([-1, -1, -5]);
    expect(Object.is(splitDays(-365)[1], 0)).toBe(true);
  });

  it('正しくない monthOverflow は RangeError', () => {
    expect(() =>
      splitDays(1, { monthOverflow: 'week' as unknown as 'day' }),
    ).toThrow("Expected 'day', 'month' or 'year'.");
  });

  it('戻り値の型に年・月・日がある', () => {
    const year = toParts(0, { largestUnit: 'year' });
    expectTypeOf(year.years).toEqualTypeOf<number>();
    expectTypeOf(year.months).toEqualTypeOf<number>();
    expectTypeOf(year.days).toEqualTypeOf<number>();
    const month = toParts(0, { largestUnit: 'month' });
    expectTypeOf(month.months).toEqualTypeOf<number>();
    expectTypeOf(month).not.toHaveProperty('years');
  });
});

describe('toParts（年・月。起点あり）', () => {
  it('実際の暦で分ける', () => {
    expect(splitDates('2024-10-15', '2027-01-20')).toEqual([2, 3, 5]);
    expect(splitDates('2025-04-01', '2026-04-01')).toEqual([1, 0, 0]);
    expect(splitDates('2025-04-01', '2026-03-31')).toEqual([0, 11, 30]);
    expect(splitDates('2026-04-01', '2026-04-01')).toEqual([0, 0, 0]);
  });

  it('起点と同じ日が無い月は、末日を区切りにする', () => {
    expect(splitDates('2025-01-31', '2025-02-27')).toEqual([0, 0, 27]);
    expect(splitDates('2025-01-31', '2025-02-28')).toEqual([0, 1, 0]);
    expect(splitDates('2025-01-31', '2025-03-01')).toEqual([0, 1, 1]);
    expect(splitDates('2024-02-29', '2025-02-28')).toEqual([1, 0, 0]);
  });

  it('負の長さは、起点から前へ数える', () => {
    expect(splitDates('2027-01-20', '2024-10-15')).toEqual([-2, -3, -5]);
    expect(splitDates('2025-03-31', '2025-02-28')).toEqual([0, -1, 0]);
  });

  it('日時を起点にでき、月だけでも数えられる', () => {
    const relativeTo = '2026-01-31T22:00:00' as DateTime;
    const end = '2026-02-28T21:00:00' as DateTime;
    expect(
      toParts(between(relativeTo, end), { largestUnit: 'month', relativeTo }),
    ).toEqual({
      months: 0,
      days: 27,
      hours: 23,
      minutes: 0,
      seconds: 0,
      milliseconds: 0,
    });
    expect(
      toParts(400 * DAY + 1, {
        largestUnit: 'month',
        relativeTo: '2026-01-01' as CalendarDate,
      }),
    ).toMatchObject({ months: 13, days: 4, milliseconds: 1 });
  });

  it('起点の時刻は、結果に影響しない', () => {
    const date = '2026-01-31' as CalendarDate;
    for (const days of [27, 28, 29, -31, -32]) {
      for (const milliseconds of [0, 1, DAY - 1]) {
        const duration = days * DAY + milliseconds;
        const expected = toParts(duration, {
          largestUnit: 'year',
          relativeTo: date,
        });
        for (const time of ['00:00:00', '12:34:56', '23:59:59']) {
          const relativeTo = `${date}T${time}` as DateTime;
          expect(
            toParts(duration, { largestUnit: 'year', relativeTo }),
          ).toEqual(expected);
        }
      }
    }
  });

  it('起点に結果を足すと、終わりに戻る（抜き取り）', () => {
    const random = createRandom(604);
    for (let index = 0; index < SAMPLE_COUNT; index += 1) {
      const start = randomPlainDateTime(random).toString() as DateTime;
      const end = randomPlainDateTime(random).toString() as DateTime;
      for (const largestUnit of ['year', 'month'] as const) {
        const parts = toParts(between(start, end), {
          largestUnit,
          relativeTo: start,
        });
        expect(Math.abs(parts.days)).toBeLessThanOrEqual(31);
        expect(dateTimeAdd(start, parts)).toBe(end);
      }
    }
  });

  it('正しくない起点は RangeError', () => {
    expect(() =>
      toParts(1, { largestUnit: 'year', relativeTo: '2026' as CalendarDate }),
    ).toThrow('Expected a CalendarDate or a DateTime.');
  });
});

describe('toParts（丸め）', () => {
  it('smallestUnit に丸め、小さい単位を 0 にする（デフォルトは切り捨て）', () => {
    const duration = 5_399_999;
    expect(toParts(duration, { smallestUnit: 'minute' })).toEqual({
      hours: 1,
      minutes: 29,
      seconds: 0,
      milliseconds: 0,
    });
    expect(
      toParts(duration, { smallestUnit: 'minute', roundingMode: 'halfExpand' }),
    ).toEqual({ hours: 1, minutes: 30, seconds: 0, milliseconds: 0 });
  });

  it('smallestUnit が無ければ、roundingMode を渡しても丸めない', () => {
    expect(toParts(5_399_999, { roundingMode: 'halfExpand' })).toEqual(
      toParts(5_399_999),
    );
  });

  it('2年11か月25日を3年にする', () => {
    const relativeTo = '2023-04-01' as CalendarDate;
    const duration = between(relativeTo, '2026-03-26' as CalendarDate);
    const options = { largestUnit: 'year', relativeTo } as const;
    expect(toParts(duration, options)).toMatchObject({
      years: 2,
      months: 11,
      days: 25,
    });
    expect(
      toParts(duration, { ...options, smallestUnit: 'month' }),
    ).toMatchObject({ years: 2, months: 11, days: 0 });
    expect(
      toParts(duration, {
        ...options,
        smallestUnit: 'month',
        roundingMode: 'halfExpand',
      }),
    ).toMatchObject({ years: 3, months: 0, days: 0 });
  });

  it('月だけで数えるときは、月だけの区切りに丸める', () => {
    // 年を使う区切り（545日 = 1年6か月）ではなく、18か月（540日）にする
    expect(
      toParts(545 * DAY, {
        largestUnit: 'month',
        smallestUnit: 'month',
        roundingMode: 'halfExpand',
      }),
    ).toMatchObject({ months: 18, days: 0 });
    expect(
      toParts(545 * DAY, { largestUnit: 'year', smallestUnit: 'month' }),
    ).toMatchObject({ years: 1, months: 6, days: 0 });
  });

  it('日に丸めて月に届けば、月に繰り上がる', () => {
    expect(
      toParts(30 * DAY - 1, {
        largestUnit: 'month',
        smallestUnit: 'day',
        roundingMode: 'halfExpand',
      }),
    ).toMatchObject({ months: 1, days: 0, hours: 0 });
  });

  it('Temporal の round と同じ（起点が28日までの日。抜き取り）', () => {
    const random = createRandom(605);
    const smallestUnits = ['year', 'month', 'day', 'hour'] as const;
    const modes = ['trunc', 'expand', 'floor', 'ceil', 'halfExpand'] as const;
    for (let index = 0; index < SAMPLE_COUNT; index += 1) {
      const start = randomPlainDateTime(random).toPlainDate();
      const plainDate = start.with({ day: Math.min(start.day, 28) });
      const days = randomInt(random, -1500, 1500);
      const milliseconds = days * DAY + randomInt(random, 0, 1) * (DAY / 2);
      const smallestUnit = smallestUnits[randomInt(random, 0, 3)] ?? 'day';
      const roundingMode = modes[randomInt(random, 0, 4)] ?? 'trunc';
      const largestUnit =
        smallestUnit !== 'year' && index % 2 === 0 ? 'month' : 'year';
      const expected = Temporal.Duration.from({ milliseconds }).round({
        largestUnit,
        smallestUnit,
        roundingMode,
        relativeTo: plainDate,
      });
      const parts: Partial<Parts<'year'>> = toParts(milliseconds, {
        largestUnit,
        smallestUnit,
        roundingMode,
        relativeTo: plainDate.toString() as CalendarDate,
      });
      expect([parts.years ?? 0, parts.months, parts.days, parts.hours]).toEqual(
        [expected.years, expected.months, expected.days, expected.hours].map(
          (value) => value + 0,
        ),
      );
    }
  });

  it('組み合わせられない単位・正しくない丸め方は RangeError', () => {
    expect(() => toParts(1, { smallestUnit: 'day' })).toThrow(
      'Invalid smallestUnit: "day". Expected a unit not larger than largestUnit (\'hour\').',
    );
    expect(() =>
      toParts(1, { largestUnit: 'year', smallestUnit: 'week' }),
    ).toThrow("other than 'week'");
    expect(
      toParts(10 * DAY, { largestUnit: 'week', smallestUnit: 'week' }),
    ).toMatchObject({ weeks: 1, days: 0 });
    expect(() =>
      toParts(1, { smallestUnit: 'decade' as unknown as 'hour' }),
    ).toThrow('Invalid smallestUnit');
    expect(() =>
      toParts(1, { roundingMode: 'round' as unknown as 'trunc' }),
    ).toThrow('Invalid roundingMode');
  });
});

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
    expect(toParts(5400, { largestUnit: undefined })).toEqual(toParts(5400));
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
      const largestUnit =
        units[randomInt(random, 0, units.length - 1)] ?? 'hour';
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
      toParts(60, { largestUnit: 'decade' as unknown as 'hour' }),
    ).toThrow(
      "Invalid largestUnit: \"decade\". Expected 'millisecond', 'second', 'minute', 'hour', 'day', 'week', 'month' or 'year'.",
    );
  });
});
