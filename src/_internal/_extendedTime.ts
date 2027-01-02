import type { ExtendedTime } from '../ExtendedTime/types';
import { DAY_SECONDS } from './_dateTime';
import type { TimeParts } from './_time';
import { formatTime, fromSecondOfDay, matchTimeParts } from './_time';

/**
 * 値の種類の名前（エラーのメッセージに使う）
 */
export const EXTENDED_TIME = 'ExtendedTime';

/**
 * 期待する形の説明（エラーのメッセージに使う）
 */
export const EXTENDED_TIME_EXPECTED = '"HH:mm:ss" (00:00:00-47:59:59)';

/**
 * 扱える秒の数の上限（47:59:59 の次）
 */
export const EXTENDED_SECONDS = DAY_SECONDS * 2;

/**
 * 時・分・秒が 00:00:00〜47:59:59 の範囲か
 */
export function isValidExtendedTimeParts({
  hour,
  minute,
  second,
}: TimeParts): boolean {
  return (
    Number.isInteger(hour) &&
    Number.isInteger(minute) &&
    Number.isInteger(second) &&
    hour >= 0 &&
    hour <= 47 &&
    minute >= 0 &&
    minute <= 59 &&
    second >= 0 &&
    second <= 59
  );
}

/**
 * 持つ形で、00:00:00〜47:59:59 か
 * @param value 値
 */
export function isExtendedTime(value: unknown): value is ExtendedTime {
  const parts = matchTimeParts(value);
  return parts !== undefined && isValidExtendedTimeParts(parts);
}

/**
 * 0時からの秒の数を、24時を超える時刻にする。範囲を外れたら `RangeError`
 * @param seconds 秒の数
 */
export function fromExtendedSecondsChecked(seconds: number): ExtendedTime {
  if (seconds < 0 || seconds >= EXTENDED_SECONDS) {
    throw new RangeError(
      `The resulting ${EXTENDED_TIME} is out of range. Hours must be between 00 and 47.`,
    );
  }
  return formatTime(fromSecondOfDay(seconds)) as ExtendedTime;
}
