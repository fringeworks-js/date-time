import type { ParseOptions } from '../types';
import { MAX_YEAR, MIN_YEAR, getDaysInMonth } from './_civil';
import {
  createInvalidOptionError,
  createInvalidValueError,
  createOutOfRangeError,
  describeValue,
} from './_errors';
import type { WallClock } from './_wallClock';
import { getWallClock, toInstant } from './_wallClock';

/**
 * 読み取る文字列の形
 * 年月（`2026-12`）、日付（`2026-12-03`）、日時（`2026-12-03T20:30`・`2026-12-03 20:30:00.123`）。
 * 日時は `Z` か `±HH:mm` のオフセットを付けられる。
 * 区切りの無い形・拡張した年・暦の注記・表示用の形は受け付けない
 */
const DATE_TIME_PATTERN =
  /^(\d{4})-(\d{2})(?:-(\d{2})(?:[T ](\d{2}):(\d{2})(?::(\d{2})(?:\.(\d{1,9}))?)?(Z|[+-]\d{2}:\d{2})?)?)?$/;

/**
 * 文字列に書かれていた細かさ
 */
export type Precision = 'month' | 'day' | 'second';

/**
 * 読み取った壁時計の日時
 */
export type ParsedDateTime = {
  /**
   * 書かれていた細かさ
   * 年月なら日は 1、日付なら時刻は 0 で埋めてある
   */
  precision: Precision;
  wallClock: WallClock;
};

/**
 * 文字列を、値の種類とその期待する形で読むための情報
 */
export type ParseTarget = {
  /**
   * エラーのメッセージに出す値の種類の名前（`CalendarDate` など）
   */
  kind: string;

  /**
   * エラーのメッセージに出す、期待する形の説明
   */
  expected: string;
};

/**
 * `ParseOptions` の値を確かめる
 * @param options オプション
 */
export function validateParseOptions(options: ParseOptions): void {
  if (options.offset !== undefined && options.offset !== 'ignore') {
    throw createInvalidOptionError('offset', options.offset, "'ignore'");
  }
}

/**
 * 時・分・秒が正しい範囲か
 */
function _isValidTime(hour: number, minute: number, second: number): boolean {
  return hour <= 23 && minute <= 59 && second <= 59;
}

/**
 * 日時の文字列を読んだ結果（タイムゾーンの変換の前）
 */
export type DateTimeFields = ParsedDateTime & {
  /**
   * ミリ秒（1ミリ秒より細かい値は切り捨てる）
   */
  millisecond: number;

  /**
   * `Z` は 0、オフセット付きはそのずれ（分）、タイムゾーンの無い文字列は `undefined`
   */
  offsetMinutes: number | undefined;

  /**
   * 書かれていたタイムゾーンの部分（`Z`・`+09:00`）
   */
  zone: string | undefined;
};

/**
 * 日時の文字列を、書かれたとおりに読む（タイムゾーンの変換はしない）
 * @param value 文字列
 * @param target 値の種類とその期待する形（エラーのメッセージに使う）
 */
export function readDateTimeFields(
  value: string,
  target: ParseTarget,
): DateTimeFields {
  const match = DATE_TIME_PATTERN.exec(value);
  if (!match) {
    throw createInvalidValueError(target.kind, value, target.expected);
  }
  const [
    ,
    yearText,
    monthText,
    dayText,
    hourText,
    minuteText,
    secondText,
    fractionText,
    zone,
  ] = match;
  const year = Number(yearText);
  const month = Number(monthText);
  const day = dayText === undefined ? 1 : Number(dayText);
  const hour = hourText === undefined ? 0 : Number(hourText);
  const minute = minuteText === undefined ? 0 : Number(minuteText);
  const second = secondText === undefined ? 0 : Number(secondText);
  if (
    year < MIN_YEAR ||
    month < 1 ||
    month > 12 ||
    day < 1 ||
    day > getDaysInMonth(year, month) ||
    !_isValidTime(hour, minute, second)
  ) {
    throw createInvalidValueError(target.kind, value, target.expected);
  }
  let precision: Precision = 'second';
  if (dayText === undefined) {
    precision = 'month';
  } else if (hourText === undefined) {
    precision = 'day';
  }
  let offsetMinutes: number | undefined;
  if (zone === 'Z') {
    offsetMinutes = 0;
  } else if (zone !== undefined) {
    const offsetHours = Number(zone.slice(1, 3));
    const minutes = Number(zone.slice(4, 6));
    if (offsetHours > 23 || minutes > 59) {
      throw createInvalidValueError(target.kind, value, target.expected);
    }
    offsetMinutes =
      (zone.startsWith('-') ? -1 : 1) * (offsetHours * 60 + minutes);
  }
  return {
    precision,
    wallClock: { year, month, day, hour, minute, second },
    millisecond:
      fractionText === undefined
        ? 0
        : Number(fractionText.slice(0, 3).padEnd(3, '0')),
    offsetMinutes,
    zone,
  };
}

/**
 * 日時の文字列を、壁時計の日時として読む（`from` の共通の約束事）
 * - `Z` 付きは `timeZone` が無ければ `RangeError`
 * - オフセット付きは `timeZone` か `offset: 'ignore'` が無ければ `RangeError`
 * - タイムゾーンの無い文字列は、そのまま読む
 * - 1秒より細かい値は切り捨てる
 * @param value 文字列
 * @param target 値の種類とその期待する形（エラーのメッセージに使う）
 * @param options オプション
 */
export function parseDateTime(
  value: string,
  target: ParseTarget,
  options: ParseOptions,
): ParsedDateTime {
  const { precision, wallClock, offsetMinutes, zone } = readDateTimeFields(
    value,
    target,
  );
  if (offsetMinutes === undefined) {
    return { precision, wallClock };
  }
  const { timeZone } = options;
  if (zone === 'Z') {
    if (timeZone === undefined) {
      throw new RangeError(
        `${describeValue(value)} is a UTC time (Z). Pass { timeZone } to read it as the wall-clock time of a place.`,
      );
    }
  } else {
    if (options.offset === 'ignore') {
      return { precision, wallClock };
    }
    if (timeZone === undefined) {
      throw new RangeError(
        `${describeValue(value)} has a UTC offset (${String(zone)}). Pass { timeZone } to read it as the wall-clock time of a place, or { offset: 'ignore' } to read the written time as is.`,
      );
    }
  }
  return {
    precision,
    wallClock: _readInTimeZone(
      toInstant(wallClock, offsetMinutes),
      timeZone,
      target,
    ),
  };
}

/**
 * タイムスタンプをある場所の壁時計の日時として読み、扱える年の範囲かを確かめる
 */
function _readInTimeZone(
  instant: Date,
  timeZone: string,
  target: ParseTarget,
): WallClock {
  const wallClock = getWallClock(instant, timeZone);
  if (wallClock.year < MIN_YEAR || wallClock.year > MAX_YEAR) {
    throw createOutOfRangeError(target.kind);
  }
  return wallClock;
}
