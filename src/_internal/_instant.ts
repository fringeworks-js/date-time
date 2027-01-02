import type { Instant } from '../Instant/types';
import { MIN_YEAR } from './_civil';
import { createOutOfRangeError } from './_errors';
import { toInstant } from './_wallClock';

/**
 * 値の種類の名前（エラーのメッセージに使う）
 */
export const INSTANT = 'Instant';

/**
 * 持つ形の説明（エラーのメッセージに使う）
 */
export const INSTANT_EXPECTED = '"YYYY-MM-DDTHH:mm:ss.sssZ" (years 0001-9999)';

/**
 * タイムスタンプの持つ形
 */
const INSTANT_PATTERN = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/;

/**
 * 扱える最も前のタイムスタンプ（0001-01-01T00:00:00.000Z）のエポックからのミリ秒
 */
const MIN_EPOCH_MILLISECONDS = toInstant({
  year: 1,
  month: 1,
  day: 1,
  hour: 0,
  minute: 0,
  second: 0,
}).getTime();

/**
 * 扱える最も後のタイムスタンプ（9999-12-31T23:59:59.999Z）のエポックからのミリ秒
 */
const MAX_EPOCH_MILLISECONDS =
  toInstant({
    year: 9999,
    month: 12,
    day: 31,
    hour: 23,
    minute: 59,
    second: 59,
  }).getTime() + 999;

/**
 * 持つ形で、実在するタイムスタンプか
 * @param value 値
 */
export function isInstant(value: unknown): value is Instant {
  if (typeof value !== 'string' || !INSTANT_PATTERN.test(value)) {
    return false;
  }
  // `Date` は 0000 年も読めるので、年の範囲は別に確かめる（上限は4桁の形で決まる）
  if (Number(value.slice(0, 4)) < MIN_YEAR) {
    return false;
  }
  const date = new Date(value);
  // 実在しない日時（2月30日など）は Invalid Date か、別の日時になる
  return !Number.isNaN(date.getTime()) && date.toISOString() === value;
}

/**
 * エポックからのミリ秒を、タイムスタンプにする。0001〜9999 年を外れたら `RangeError`
 * @param epochMilliseconds エポックからのミリ秒（整数）
 */
export function fromEpochMillisecondsChecked(
  epochMilliseconds: number,
): Instant {
  if (
    epochMilliseconds < MIN_EPOCH_MILLISECONDS ||
    epochMilliseconds > MAX_EPOCH_MILLISECONDS
  ) {
    throw createOutOfRangeError(INSTANT);
  }
  return new Date(epochMilliseconds).toISOString() as Instant;
}

/**
 * タイムスタンプを、エポックからのミリ秒にする（確かめた値を受け取る）
 * @param instant タイムスタンプ
 */
export function toEpochMillisecondsOf(instant: Instant): number {
  return new Date(instant).getTime();
}
