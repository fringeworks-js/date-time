import { roundSigned } from '../../_internal/_duration';
import {
  roundToYearMonth,
  splitYearMonth,
} from '../../_internal/_durationCalendar';
import { assertDuration } from '../../_internal/_durationValue';
import { createInvalidOptionError } from '../../_internal/_errors';
import { validateRoundingMode } from '../../_internal/_round';
import type { Duration } from '../types';
import type { LargestUnit, Parts, ToPartsOptions } from './types';

/**
 * 単位の大きい順の一覧
 * 年・月は日数が一定でないため、ミリ秒の数を持たない
 */
const UNITS = [
  { unit: 'year', key: 'years', milliseconds: undefined },
  { unit: 'month', key: 'months', milliseconds: undefined },
  { unit: 'week', key: 'weeks', milliseconds: 604_800_000 },
  { unit: 'day', key: 'days', milliseconds: 86_400_000 },
  { unit: 'hour', key: 'hours', milliseconds: 3_600_000 },
  { unit: 'minute', key: 'minutes', milliseconds: 60_000 },
  { unit: 'second', key: 'seconds', milliseconds: 1000 },
  { unit: 'millisecond', key: 'milliseconds', milliseconds: 1 },
] as const;

/**
 * 単位の、`UNITS` の中の位置。単位の名前でなければ `RangeError`
 * @param name オプションの名前
 * @param value オプションの値
 */
function _getUnitIndex(name: string, value: LargestUnit): number {
  const index = UNITS.findIndex(({ unit }) => unit === value);
  if (index < 0) {
    throw createInvalidOptionError(
      name,
      value,
      "'millisecond', 'second', 'minute', 'hour', 'day', 'week', 'month' or 'year'",
    );
  }
  return index;
}

/**
 * 時間の長さを、年・月・週・日・時・分・秒・ミリ秒に分ける
 *
 * 最大の単位は、デフォルトで時（`{ hours: 160, minutes: 30, seconds: 0, milliseconds: 0 }`）。0 の単位も含める。
 * 競技の記録や上映時間のように、時に繰り上げないときは `largestUnit: 'minute'` を指定する。
 * 結果は `Intl.DurationFormat` の `format` にそのまま渡すことができる。
 *
 * `smallestUnit` を指定すると、その単位に丸めてから分ける（それより小さい単位は 0 になる）。省略すると丸めない。
 * 丸め方は `roundingMode` で指定する。デフォルトは切り捨て。
 *
 * 年・月（`largestUnit: 'year'`・`'month'`）は日数が一定でないので、次の2つの分け方がある。どちらも週には分けない。
 *
 * - `relativeTo` に起点を渡すと、実際の暦で分ける（契約期間など）
 * - `relativeTo` を省略すると、1年を365日、1か月を30日と数えた目安になる（経験年数など）。日数は `daysPerYear`・`daysPerMonth`、12か月分になった端数の扱いは `monthOverflow` で変更することができる
 * @param duration 時間の長さ（ミリ秒）
 * @param options 単位の範囲・丸め方・年と月の数え方のオプション
 * @returns 単位ごとに分けた時間の長さ
 * @throws {RangeError} 時間の長さ・オプションが不正な場合
 */
export default function toParts<U extends LargestUnit = 'hour'>(
  duration: Duration,
  options: ToPartsOptions<U> = {},
): Parts<U> {
  assertDuration(duration);
  const largestUnit: LargestUnit = options.largestUnit ?? 'hour';
  const { smallestUnit = 'millisecond', roundingMode = 'trunc' } = options;
  const largestIndex = _getUnitIndex('largestUnit', largestUnit);
  const smallestIndex = _getUnitIndex('smallestUnit', smallestUnit);
  validateRoundingMode('roundingMode', roundingMode);
  const withYears = largestUnit === 'year';
  const isYearMonth = withYears || largestUnit === 'month';
  if (
    smallestIndex < largestIndex ||
    (isYearMonth && smallestUnit === 'week')
  ) {
    throw createInvalidOptionError(
      'smallestUnit',
      smallestUnit,
      `a unit not larger than largestUnit ('${largestUnit}')${isYearMonth ? ", other than 'week'" : ''}`,
    );
  }

  // 丸めた長さは単位の区切りに乗るので、同じ数え方で分ければ、小さい単位は 0 になる
  const rounded =
    smallestUnit === 'year' || smallestUnit === 'month'
      ? roundToYearMonth(
          duration,
          smallestUnit,
          roundingMode,
          withYears,
          options,
        )
      : roundSigned(
          duration,
          UNITS[smallestIndex]?.milliseconds ?? 1,
          roundingMode,
        );
  const sign = rounded < 0 ? -1 : 1;
  // -0 を作らない
  const signed = (value: number) => (value === 0 ? 0 : value * sign);
  let rest = Math.abs(rounded);
  const parts: Record<string, number> = {};
  if (isYearMonth) {
    const split = splitYearMonth(rounded, withYears, options);
    if (withYears) {
      parts.years = signed(split.years);
    }
    parts.months = signed(split.months);
    ({ rest } = split);
  }
  for (const { unit, key, milliseconds } of UNITS.slice(largestIndex)) {
    if (milliseconds !== undefined && !(isYearMonth && unit === 'week')) {
      parts[key] = signed(Math.floor(rest / milliseconds));
      rest %= milliseconds;
    }
  }
  return parts as Parts<U>;
}
