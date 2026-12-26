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
 * 日時に長さを足す（負の数で引く）
 * 年と月を先に足し、足した先の月に同じ日が無ければ末日にしてから、週・日・時・分・秒を足す（Temporal の `add` と同じ）。
 * 日時は壁時計の値なので、1日は常に24時間（夏時間を考えない）。日をまたげば日付に繰り上がる
 * @param dateTime 日時
 * ミリ秒も足せる（`Duration` は `{ milliseconds: d }` で渡す）。足した結果の1秒に満たない分は切り捨てる
 * @param duration 足す長さ（`{ hours: 1, minutes: 30 }` など）。型に無い単位は型エラーになる（実行時は無視する）
 * @returns 足した日時
 * @throws {RangeError} 整数でない長さを渡した場合や、0001〜9999 年を外れる場合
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
