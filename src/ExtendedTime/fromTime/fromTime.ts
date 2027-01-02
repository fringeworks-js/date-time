import { DAY_SECONDS } from '../../_internal/_dateTime';
import { validateDayStartHour } from '../../_internal/_dayBoundary';
import { fromExtendedSecondsChecked } from '../../_internal/_extendedTime';
import { toSecondOfDay } from '../../_internal/_time';
import type { Time } from '../../Time/types';
import type { ExtendedTime } from '../types';
import type { FromTimeOptions } from './types';

/**
 * 時刻を、24時を超える時刻に変換する（日付が変わる時刻より前なら24時間を加算する）
 *
 * `dayStartHour: 5` なら、`'01:30:00'` は `'25:30:00'`、`'05:00:00'` はそのまま。
 * @param time 時刻
 * @param options 日付が変わる時刻のオプション
 * @returns 24時を超える時刻
 * @throws {RangeError} `dayStartHour` が不正な場合
 */
export default function fromTime(
  time: Time,
  options: FromTimeOptions = {},
): ExtendedTime {
  const dayStartHour = validateDayStartHour(options.dayStartHour);
  const seconds = toSecondOfDay(time);
  return fromExtendedSecondsChecked(
    seconds < dayStartHour * 3600 ? seconds + DAY_SECONDS : seconds,
  );
}
