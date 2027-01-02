import type { Time } from '../Time/types';
import { DAY_SECONDS, isValidTimeParts } from './_dateTime';
import { createInvalidValueError } from './_errors';
import { pad } from './_format';

/**
 * 値の種類の名前（エラーのメッセージに使う）
 */
export const TIME = 'Time';

/**
 * 期待する形の説明（エラーのメッセージに使う）
 */
export const TIME_EXPECTED = '"HH:mm:ss" (00:00:00-23:59:59)';

/**
 * 持つ形（`'HH:mm:ss'`）の長さ
 * 日時（`'YYYY-MM-DDTHH:mm:ss'`）の末尾も同じ長さの時刻なので、時刻か日時かの見分けと、日時の時刻の部分の取り出しに使う
 */
export const TIME_LENGTH = 8;

/**
 * 時・分・秒
 */
export type TimeParts = {
  hour: number;
  minute: number;
  second: number;
};

/**
 * 持つ形（時は2桁。24以上かは別に確かめる）
 */
const TIME_PATTERN = /^(\d{2}):(\d{2}):(\d{2})$/;

/**
 * `from` が受け付ける時刻の文字列（秒・1秒より細かい値は省ける）
 */
const TIME_STRING_PATTERN = /^(\d{2}):(\d{2})(?::(\d{2})(?:\.\d{1,9})?)?$/;

/**
 * 持つ形の文字列を時・分・秒にする。形が違えば `undefined`
 * 時の上限は確かめない（`ExtendedTime` と共有する）
 * @param value 値
 */
export function matchTimeParts(value: unknown): TimeParts | undefined {
  if (typeof value !== 'string') {
    return undefined;
  }
  const match = TIME_PATTERN.exec(value);
  if (!match) {
    return undefined;
  }
  return {
    hour: Number(match[1]),
    minute: Number(match[2]),
    second: Number(match[3]),
  };
}

/**
 * `from` が受け付ける時刻の文字列を読む（1秒より細かい値は切り捨てる）。形が違えば `undefined`
 * 時の上限は確かめない
 * @param value 文字列
 */
export function readTimeString(value: string): TimeParts | undefined {
  const match = TIME_STRING_PATTERN.exec(value);
  if (!match) {
    return undefined;
  }
  return {
    hour: Number(match[1]),
    minute: Number(match[2]),
    second: match[3] === undefined ? 0 : Number(match[3]),
  };
}

/**
 * 持つ形で、00:00:00〜23:59:59 の時刻か
 * @param value 値
 */
export function isTime(value: unknown): value is Time {
  const parts = matchTimeParts(value);
  return (
    parts !== undefined &&
    isValidTimeParts(parts.hour, parts.minute, parts.second)
  );
}

/**
 * 時・分・秒を `'HH:mm:ss'` にする（確かめた値を受け取る）
 * @param parts 時・分・秒
 */
export function formatTime({ hour, minute, second }: TimeParts): string {
  return `${pad(hour)}:${pad(minute)}:${pad(second)}`;
}

/**
 * 時刻を時・分・秒にする（確かめた値を受け取る）
 * @param time 時刻
 */
export function toTimeParts(time: string): TimeParts {
  return {
    hour: Number(time.slice(0, 2)),
    minute: Number(time.slice(3, 5)),
    second: Number(time.slice(6, 8)),
  };
}

/**
 * 時刻・24時を超える時刻を、0時からの秒の数にする（確かめた値を受け取る）
 * @param time 時刻
 */
export function toSecondOfDay(time: string): number {
  const { hour, minute, second } = toTimeParts(time);
  return hour * 3600 + minute * 60 + second;
}

/**
 * 0時からの秒の数を時・分・秒にする（時は24を超えてもよい）
 * @param seconds 0 以上の秒の数
 */
export function fromSecondOfDay(seconds: number): TimeParts {
  return {
    hour: Math.floor(seconds / 3600),
    minute: Math.floor((seconds % 3600) / 60),
    second: seconds % 60,
  };
}

/**
 * 秒の数を、1日の中で一周させて時刻にする
 * @param seconds 秒の数（負の数や1日を超える数でもよい）
 */
export function wrapToTime(seconds: number): Time {
  return formatTime(
    fromSecondOfDay(((seconds % DAY_SECONDS) + DAY_SECONDS) % DAY_SECONDS),
  ) as Time;
}

/**
 * オブジェクトから時・分・秒を読む（分・秒は省ける）
 * Temporal の `PlainTime` もそのまま読める
 * @param value 渡された値
 * @param kind エラーのメッセージに出す値の種類の名前
 */
export function readTimeFields(value: unknown, kind: string): TimeParts {
  const expected = '{ hour, minute?, second? }';
  if (typeof value !== 'object' || value === null) {
    throw createInvalidValueError(kind, value, `a string or ${expected}`);
  }
  const record = value as Record<string, unknown>;
  const read = (key: string, optional: boolean): number => {
    const field = record[key];
    if (field === undefined && optional) {
      return 0;
    }
    if (typeof field !== 'number') {
      throw createInvalidValueError(kind, value, expected);
    }
    return field;
  };
  return {
    hour: read('hour', false),
    minute: read('minute', true),
    second: read('second', true),
  };
}
