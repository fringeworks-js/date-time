import type { RoundingMode } from '../types';
import { createInvalidValueError } from './_errors';
import { roundNonNegative } from './_round';

/**
 * 値の種類の名前（エラーのメッセージに使う）
 */
export const DURATION = 'Duration';

/**
 * ISO 8601 の長さの文字列
 * 小数は秒だけに認める（`'PT1.5H'` は受け付けない）
 */
const ISO_DURATION_PATTERN =
  /^([+-])?P(?:(\d+)Y)?(?:(\d+)M)?(?:(\d+)W)?(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)(?:\.(\d{1,9}))?S)?)?$/;

/**
 * ISO 8601 の長さの文字列を読んだ結果（各単位は 0 以上の整数。符号は `sign`）
 */
export type IsoDurationFields = {
  sign: 1 | -1;
  years: bigint;
  months: bigint;
  weeks: bigint;
  days: bigint;
  hours: bigint;
  minutes: bigint;
  seconds: bigint;
  /**
   * 秒の小数のうち、ミリ秒の部分（1ミリ秒より細かい値は切り捨てる）
   */
  milliseconds: bigint;
};

/**
 * ISO 8601 の長さの文字列を読む。形が違えば `undefined`
 * @param value 文字列
 */
export function readIsoDuration(value: string): IsoDurationFields | undefined {
  const match = ISO_DURATION_PATTERN.exec(value);
  // P だけ・T のあとが空の形は受け付けない
  if (!match || value.endsWith('P') || value.endsWith('T')) {
    return undefined;
  }
  const [, sign, y, mo, w, d, h, mi, s, fraction] = match;
  const toBigInt = (text: string | undefined) =>
    text === undefined ? 0n : BigInt(text);
  return {
    sign: sign === '-' ? -1 : 1,
    years: toBigInt(y),
    months: toBigInt(mo),
    weeks: toBigInt(w),
    days: toBigInt(d),
    hours: toBigInt(h),
    minutes: toBigInt(mi),
    seconds: toBigInt(s),
    milliseconds: toBigInt(fraction?.slice(0, 3).padEnd(3, '0')),
  };
}

/**
 * 計算した数が安全な整数かを確かめて、数にする
 * @param value 計算した値
 * @param kind 値の種類の名前
 * @param source 渡された値（エラーのメッセージに使う）
 * @param expected 期待する形の説明
 */
export function toSafeNumber(
  value: bigint,
  kind: string,
  source: unknown,
  expected: string,
): number {
  const number = Number(value);
  if (!Number.isSafeInteger(number)) {
    throw createInvalidValueError(
      kind,
      source,
      `${expected} within Number.MAX_SAFE_INTEGER`,
    );
  }
  return number;
}

/**
 * オブジェクトの省略できる整数のプロパティを、bigint で読む（省略したものは 0）
 * @param record オブジェクト
 * @param key プロパティの名前
 * @param kind 値の種類の名前
 * @param value 渡された値（エラーのメッセージに使う）
 * @param expected 期待する形の説明
 */
export function readIntegerField(
  record: Record<string, unknown>,
  key: string,
  kind: string,
  value: unknown,
  expected: string,
): bigint {
  const field = record[key];
  if (field === undefined) {
    return 0n;
  }
  if (typeof field !== 'number' || !Number.isSafeInteger(field)) {
    throw createInvalidValueError(kind, value, expected);
  }
  return BigInt(field);
}

/**
 * 符号のある数の丸め方を、絶対値の丸め方にする
 * 負の数は絶対値を丸めてから符号を戻すので、`floor` と `ceil` の向きが入れ替わる
 * @param mode 丸め方
 * @param sign 数の符号
 */
export function toMagnitudeMode(
  mode: RoundingMode,
  sign: 1 | -1,
): RoundingMode {
  if (sign < 0) {
    if (mode === 'floor') {
      return 'expand';
    }
    if (mode === 'ceil') {
      return 'trunc';
    }
  }
  return mode;
}

/**
 * 符号のある整数を、丸めの間隔の倍数に丸める（0 から数える。Temporal の `Duration#round` と同じ）
 * @param value 整数
 * @param step 丸めの間隔
 * @param mode 丸め方
 */
export function roundSigned(
  value: number,
  step: number,
  mode: RoundingMode,
): number {
  if (value >= 0) {
    return roundNonNegative(value, step, mode);
  }
  const rounded = roundNonNegative(-value, step, toMagnitudeMode(mode, -1));
  return rounded === 0 ? 0 : -rounded;
}
