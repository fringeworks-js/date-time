import { getDaysInMonth } from '../../_internal/_civil';
import {
  DATE_TIME,
  DAY_SECONDS,
  fromSecondNumberChecked,
  toSecondNumber,
  toWallClock,
} from '../../_internal/_dateTime';
import { toInteger } from '../../_internal/_integer';
import type { NoExtraKeys } from '../../_internal/_types';
import {
  fromMonthNumberChecked,
  toMonthNumber,
} from '../../_internal/_yearMonth';
import type { DateTime } from '../types';
import type { DurationLike } from './types';

/**
 * 日時に年・月・週・日・時・分・秒・ミリ秒を加算する（負の数で減算する）
 *
 * 年と月を先に加算し、その月に同じ日がなければ末日にしてから、週以下の単位を加算する（Temporal の `add` と同じ）。
 * 日時はタイムゾーンを持たないので、1日は常に24時間になる（夏時間は考慮しない）。
 * ミリ秒も加算することができる（`Duration` は `{ milliseconds: d }` で渡す）。計算結果の1秒未満は切り捨てる。
 * @param dateTime 日時
 * @param duration 加算する値（`{ hours: 1, minutes: 30 }` など）。型にない単位は型エラーになる（実行時は無視する）
 * @returns 計算後の日時
 * @throws {RangeError} 整数でない値を渡した場合や、0001〜9999 年に収まらない場合
 */
export default function add<D extends DurationLike>(
  dateTime: DateTime,
  duration: NoExtraKeys<D, DurationLike>,
): DateTime {
  const months =
    toInteger(duration.years, 'years') * 12 +
    toInteger(duration.months, 'months');
  const seconds =
    (toInteger(duration.weeks, 'weeks') * 7 +
      toInteger(duration.days, 'days')) *
      DAY_SECONDS +
    toInteger(duration.hours, 'hours') * 3600 +
    toInteger(duration.minutes, 'minutes') * 60 +
    toInteger(duration.seconds, 'seconds') +
    // 値は秒までなので、足した結果の1秒に満たない分を切り捨てる
    Math.floor(toInteger(duration.milliseconds, 'milliseconds') / 1000);
  const wallClock = toWallClock(dateTime);
  if (months !== 0) {
    const { year, month } = fromMonthNumberChecked(
      toMonthNumber(wallClock) + months,
      DATE_TIME,
    );
    wallClock.year = year;
    wallClock.month = month;
    wallClock.day = Math.min(wallClock.day, getDaysInMonth(year, month));
  }
  return fromSecondNumberChecked(toSecondNumber(wallClock) + seconds);
}
