import type { DateTime } from '../DateTime/types';
import type { DateTimeRange } from '../DateTimeRange/types';
import { toSecondNumber, toWallClock } from './_dateTime';
import { assertBounded, DATE_TIME_RANGE } from './_range';

/**
 * 両端がある日時の範囲を、通しの秒の数 `[start, end)` にする（開いた範囲は `RangeError`）
 * @param range 日時の範囲
 */
export function toBoundedSeconds(range: DateTimeRange): [number, number] {
  assertBounded(range, DATE_TIME_RANGE);
  return [
    toSecondNumber(toWallClock(range.start as DateTime)),
    toSecondNumber(toWallClock(range.end as DateTime)),
  ];
}
