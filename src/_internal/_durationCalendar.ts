import type { CalendarDate } from '../CalendarDate/types';
import type { DateTime } from '../DateTime/types';
import type { YearMonthOptions } from '../Duration/types';
import type { RoundingMode } from '../types';
import { isCalendarDate, toParts } from './_calendarDate';
import { fromDayNumber, getDaysInMonth, toDayNumber } from './_civil';
import { isDateTime } from './_dateTime';
import { toMagnitudeMode } from './_duration';
import { createInvalidOptionError } from './_errors';
import { isRoundedUp } from './_round';
import { fromMonthNumber, toMonthNumber } from './_yearMonth';

/**
 * 1日のミリ秒の数
 */
const DAY_MILLISECONDS = 86_400_000;

/**
 * 1年の日数のデフォルト
 */
const DEFAULT_DAYS_PER_YEAR = 365;

/**
 * 1か月の日数のデフォルト
 */
const DEFAULT_DAYS_PER_MONTH = 30;

/**
 * 年・月の数（どちらも 0 以上）
 */
type YearMonthCount = {
  /**
   * 年の数（月だけで数えるときは、いつも 0）
   */
  years: number;
  months: number;
};

/**
 * 年・月の区切りの位置（どれも、長さの始まりから数えた日数）
 */
type YearMonthGrid = {
  /**
   * 日数に収まる、いちばん大きい年・月
   */
  count: (days: number) => YearMonthCount;

  /**
   * 年・月の区切りまでの日数
   */
  getDays: (count: YearMonthCount) => number;

  /**
   * 次の月の区切り。`days` はその区切りに届く日数、`target` は切り上げた結果にする日数
   * 2つが違うのは、12か月分になると1年に繰り上げるとき（360日で届き、365日の1年にする）だけ
   */
  getNextMonth: (count: YearMonthCount) => { days: number; target: number };
};

/**
 * 起点の日付から、実際の暦で数える区切り
 * 起点に月を足した日（同じ日が無い月は末日）を区切りにするので、
 * 起点に月・残りの順で足すと（`DateTime.add` と同じ数え方）、ちょうど終わりになる。
 * 起点から区切りまでは、起点が何時でもちょうど日の単位になる。そのため、起点が日時でも日付だけを使う
 * @param relativeTo 起点
 * @param sign 長さの向き（起点から後ろなら `1`、前なら `-1`）
 * @param withYears 年を使うか（`false` なら月だけで数える）
 */
function _createCalendarGrid(
  relativeTo: CalendarDate | DateTime,
  sign: 1 | -1,
  withYears: boolean,
): YearMonthGrid {
  if (!isCalendarDate(relativeTo) && !isDateTime(relativeTo)) {
    throw createInvalidOptionError(
      'relativeTo',
      relativeTo,
      'a CalendarDate or a DateTime',
    );
  }
  const start = toParts(relativeTo.slice(0, 10) as CalendarDate);
  const startDay = toDayNumber(start.year, start.month, start.day);
  const startMonth = toMonthNumber(start);

  const getDays = ({ years, months }: YearMonthCount) => {
    const { year, month } = fromMonthNumber(
      startMonth + sign * (years * 12 + months),
    );
    const day = Math.min(start.day, getDaysInMonth(year, month));
    return sign * (toDayNumber(year, month, day) - startDay);
  };
  return {
    count: (days) => {
      // 終わりと同じ月まで進め、行き過ぎていたら1か月戻す
      const endMonth = toMonthNumber(fromDayNumber(startDay + sign * days));
      let months = sign * (endMonth - startMonth);
      if (getDays({ years: 0, months }) > days) {
        months -= 1;
      }
      return withYears
        ? { years: Math.floor(months / 12), months: months % 12 }
        : { years: 0, months };
    },
    getDays,
    getNextMonth: ({ years, months }) => {
      const days = getDays({ years, months: months + 1 });
      return { days, target: days };
    },
  };
}

/**
 * 日数を、決まった日数の単位で数える
 * 単位が小数のときは、区切りを日に丸める（365 / 12 なら 30日・61日・91日…）
 * @param days 日数
 * @param unitDays 単位の日数（1 以上）
 */
function _countUnits(days: number, unitDays: number): number {
  let count = Math.floor((days + 0.5) / unitDays);
  // 割り算の誤差と、丸めた区切りのずれを直す
  while (Math.round(count * unitDays) > days) {
    count -= 1;
  }
  while (Math.round((count + 1) * unitDays) <= days) {
    count += 1;
  }
  return count;
}

/**
 * 日数のオプションを読む（1 以上の数でなければデフォルト）
 */
function _readDays(value: number | undefined, defaultValue: number): number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 1
    ? value
    : defaultValue;
}

/**
 * 起点の無い長さを、決まった日数の年・月で数える区切り
 * @param options 1年・1か月の日数と、12か月分になった端数の扱い
 * @param withYears 年を使うか（`false` なら月だけで数える）
 */
function _createFixedGrid(
  options: YearMonthOptions,
  withYears: boolean,
): YearMonthGrid {
  const { monthOverflow = 'day' } = options;
  if (
    monthOverflow !== 'day' &&
    monthOverflow !== 'month' &&
    monthOverflow !== 'year'
  ) {
    throw createInvalidOptionError(
      'monthOverflow',
      monthOverflow,
      "'day', 'month' or 'year'",
    );
  }
  const daysPerYear = _readDays(options.daysPerYear, DEFAULT_DAYS_PER_YEAR);
  const daysPerMonth = _readDays(options.daysPerMonth, DEFAULT_DAYS_PER_MONTH);
  const getDays = ({ years, months }: YearMonthCount) =>
    Math.round(years * daysPerYear) + Math.round(months * daysPerMonth);
  return {
    count: (days) => {
      const years = withYears ? _countUnits(days, daysPerYear) : 0;
      const daysInYear = days - getDays({ years, months: 0 });
      const months = _countUnits(daysInYear, daysPerMonth);
      if (withYears && months >= 12) {
        if (monthOverflow === 'year') {
          return { years: years + 1, months: 0 };
        }
        if (monthOverflow === 'day') {
          return { years, months: 11 };
        }
      }
      return { years, months };
    },
    getDays,
    getNextMonth: ({ years, months }) => {
      const days = getDays({ years, months: months + 1 });
      if (!withYears) {
        return { days, target: days };
      }
      const nextYear = getDays({ years: years + 1, months: 0 });
      const overflows = months + 1 >= 12;
      if (days >= nextYear || (overflows && monthOverflow === 'day')) {
        return { days: nextYear, target: nextYear };
      }
      return {
        days,
        target: overflows && monthOverflow === 'year' ? nextYear : days,
      };
    },
  };
}

/**
 * 年・月の区切りを、起点の有無に合わせて選ぶ
 */
function _createGrid(
  options: YearMonthOptions,
  sign: 1 | -1,
  withYears: boolean,
): YearMonthGrid {
  return options.relativeTo === undefined
    ? _createFixedGrid(options, withYears)
    : _createCalendarGrid(options.relativeTo, sign, withYears);
}

/**
 * 長さを、年・月と、月に満たない残りに分ける
 * @param duration 時間の長さ（ミリ秒）
 * @param withYears 年に分けるか（`false` なら月だけで数える）
 * @param options 年・月の数え方
 * @returns 年・月の数と残りのミリ秒の数（どれも 0 以上。符号は付けない）
 */
export function splitYearMonth(
  duration: number,
  withYears: boolean,
  options: YearMonthOptions,
): YearMonthCount & { rest: number } {
  const magnitude = Math.abs(duration);
  const grid = _createGrid(options, duration < 0 ? -1 : 1, withYears);
  const count = grid.count(Math.floor(magnitude / DAY_MILLISECONDS));
  return {
    ...count,
    // 1年に繰り上げたときは、区切りが長さより後ろになる。残りは無いものとする
    rest: Math.max(0, magnitude - grid.getDays(count) * DAY_MILLISECONDS),
  };
}

/**
 * 長さを、年・月の区切りに丸める。前後の区切りの真ん中を四捨五入の境にする
 * 起点が無いときは、年を使って数えるかどうかで月の区切りがずれるので、分けるときと同じ `withYears` を渡す
 * （545日は、年を使うと1年6か月ちょうど、月だけだと18か月と5日）
 * @param duration 時間の長さ（ミリ秒）
 * @param unit 丸める単位
 * @param mode 丸め方
 * @param withYears 年を使って数えるか
 * @param options 年・月の数え方
 */
export function roundToYearMonth(
  duration: number,
  unit: 'year' | 'month',
  mode: RoundingMode,
  withYears: boolean,
  options: YearMonthOptions,
): number {
  const sign = duration < 0 ? -1 : 1;
  const magnitude = Math.abs(duration);
  const grid = _createGrid(options, sign, withYears);
  const count = grid.count(Math.floor(magnitude / DAY_MILLISECONDS));
  const { years } = count;
  let lower: number;
  let next: { days: number; target: number };
  if (unit === 'month') {
    lower = grid.getDays(count);
    next = grid.getNextMonth(count);
  } else {
    lower = grid.getDays({ years, months: 0 });
    const days = grid.getDays({ years: years + 1, months: 0 });
    next = { days, target: days };
  }
  const roundUp = isRoundedUp(
    Math.max(0, magnitude - lower * DAY_MILLISECONDS),
    (next.days - lower) * DAY_MILLISECONDS,
    unit === 'month' ? count.months : years,
    toMagnitudeMode(mode, sign),
  );
  const rounded = (roundUp ? next.target : lower) * DAY_MILLISECONDS;
  return rounded === 0 ? 0 : rounded * sign;
}
