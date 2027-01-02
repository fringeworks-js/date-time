import type { DayBoundaryOptions } from '../types';
import type { DateParts } from './_civil';
import { MIN_YEAR, fromDayNumber, toDayNumber } from './_civil';
import { createInvalidOptionError, createOutOfRangeError } from './_errors';
import type { WallClock } from './_wallClock';
import { LOCAL_TIME_ZONE, getWallClock } from './_wallClock';

/**
 * 日付が変わる時刻を確かめて返す
 * @param dayStartHour 日付が変わる時刻（0〜23 の整数）。省略すると 0
 */
export function validateDayStartHour(dayStartHour: number | undefined): number {
  if (dayStartHour === undefined) {
    return 0;
  }
  if (
    !Number.isInteger(dayStartHour) ||
    dayStartHour < 0 ||
    dayStartHour > 23
  ) {
    throw createInvalidOptionError(
      'dayStartHour',
      dayStartHour,
      'an integer from 0 to 23',
    );
  }
  return dayStartHour;
}

/**
 * 壁時計の日時がどの日か（日付が変わる時刻を考慮する）
 * 区切りより前の時刻は前の日にする
 * @param wallClock 壁時計の日時
 * @param dayStartHour 日付が変わる時刻（確かめた値）
 * @param kind 範囲を外れたときのエラーに出す値の種類の名前
 */
export function toDateParts(
  wallClock: WallClock,
  dayStartHour: number,
  kind: string,
): DateParts {
  const { year, month, day } = wallClock;
  if (wallClock.hour >= dayStartHour) {
    return { year, month, day };
  }
  const parts = fromDayNumber(toDayNumber(year, month, day) - 1);
  if (parts.year < MIN_YEAR) {
    throw createOutOfRangeError(kind);
  }
  return parts;
}

/**
 * 今日がどの日か（「今日・今月」を取る `now` の共通の処理）
 * @param options タイムゾーンと、日付が変わる時刻のオプション
 * @param kind 範囲を外れたときのエラーに出す値の種類の名前
 */
export function getTodayParts(
  options: DayBoundaryOptions,
  kind: string,
): DateParts {
  const dayStartHour = validateDayStartHour(options.dayStartHour);
  const wallClock = getWallClock(
    new Date(),
    options.timeZone ?? LOCAL_TIME_ZONE,
  );
  return toDateParts(wallClock, dayStartHour, kind);
}
