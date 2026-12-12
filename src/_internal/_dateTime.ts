import type { DateTime } from '../DateTime/types';
import {
  MAX_YEAR,
  MIN_YEAR,
  fromDayNumber,
  isValidDateParts,
  toDayNumber,
} from './_civil';
import { createOutOfRangeError } from './_errors';
import { formatDate, pad } from './_format';
import type { WallClock } from './_wallClock';

/**
 * 値の種類の名前（エラーのメッセージに使う）
 */
export const DATE_TIME = 'DateTime';

/**
 * 期待する形の説明（エラーのメッセージに使う）
 */
export const DATE_TIME_EXPECTED =
  '"YYYY-MM-DDTHH:MM:SS" (an existing date-time, years 0001-9999)';

/**
 * 1日の秒の数
 */
export const DAY_SECONDS = 86_400;

/**
 * 日時の持つ形
 */
const DATE_TIME_PATTERN = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})$/;

/**
 * 時・分・秒が正しいか（整数で、範囲の中）
 */
export function isValidTimeParts(
  hour: number,
  minute: number,
  second: number,
): boolean {
  return (
    Number.isInteger(hour) &&
    Number.isInteger(minute) &&
    Number.isInteger(second) &&
    hour >= 0 &&
    hour <= 23 &&
    minute >= 0 &&
    minute <= 59 &&
    second >= 0 &&
    second <= 59
  );
}

/**
 * 持つ形で、実在する日時か
 * @param value 値
 */
export function isDateTime(value: unknown): value is DateTime {
  if (typeof value !== 'string') {
    return false;
  }
  const match = DATE_TIME_PATTERN.exec(value);
  if (!match) {
    return false;
  }
  return (
    isValidDateParts(Number(match[1]), Number(match[2]), Number(match[3])) &&
    isValidTimeParts(Number(match[4]), Number(match[5]), Number(match[6]))
  );
}

/**
 * 日時を壁時計の日時にする（確かめた値を受け取る）
 * @param dateTime 日時
 */
export function toWallClock(dateTime: DateTime): WallClock {
  return {
    year: Number(dateTime.slice(0, 4)),
    month: Number(dateTime.slice(5, 7)),
    day: Number(dateTime.slice(8, 10)),
    hour: Number(dateTime.slice(11, 13)),
    minute: Number(dateTime.slice(14, 16)),
    second: Number(dateTime.slice(17, 19)),
  };
}

/**
 * 壁時計の日時を日時にする（確かめた値を受け取る）
 * @param wallClock 壁時計の日時
 */
export function fromWallClockParts({
  year,
  month,
  day,
  hour,
  minute,
  second,
}: WallClock): DateTime {
  return `${formatDate(year, month, day)}T${pad(hour)}:${pad(minute)}:${pad(second)}` as DateTime;
}

/**
 * 壁時計の日時を、日時にする。年が 0001〜9999 を外れたら `RangeError`
 * @param wallClock 壁時計の日時
 */
export function fromWallClockChecked(wallClock: WallClock): DateTime {
  if (wallClock.year < MIN_YEAR || wallClock.year > MAX_YEAR) {
    throw createOutOfRangeError(DATE_TIME);
  }
  return fromWallClockParts(wallClock);
}

/**
 * 日時を、通しの秒の数にする
 * @param wallClock 壁時計の日時
 */
export function toSecondNumber(wallClock: WallClock): number {
  return (
    toDayNumber(wallClock.year, wallClock.month, wallClock.day) * DAY_SECONDS +
    wallClock.hour * 3600 +
    wallClock.minute * 60 +
    wallClock.second
  );
}

/**
 * 通しの秒の数を、日時にする。年が 0001〜9999 を外れたら `RangeError`
 * @param secondNumber 通しの秒の数
 */
export function fromSecondNumberChecked(secondNumber: number): DateTime {
  const dayNumber = Math.floor(secondNumber / DAY_SECONDS);
  const seconds = secondNumber - dayNumber * DAY_SECONDS;
  return fromWallClockChecked({
    ...fromDayNumber(dayNumber),
    hour: Math.floor(seconds / 3600),
    minute: Math.floor((seconds % 3600) / 60),
    second: seconds % 60,
  });
}
