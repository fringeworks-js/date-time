import { createInvalidValueError } from './_errors';

/**
 * 値の種類の名前（エラーのメッセージに使う）
 */
export const YEAR = 'Year';

/**
 * 4桁の年の文字列
 */
const YEAR_PATTERN = /^\d{4}$/;

/**
 * 4桁の年の文字列なら数にする。違えば `undefined`
 * @param value 文字列
 */
export function readYearString(value: string): number | undefined {
  return YEAR_PATTERN.test(value) ? Number(value) : undefined;
}

/**
 * 数でも文字列でもない値のエラー
 * @param kind 値の種類の名前
 * @param value 渡された値
 */
export function createNotYearError(kind: string, value: unknown): RangeError {
  return createInvalidValueError(
    kind,
    value,
    'an integer from 1 to 9999, or a string such as "2026" or "2026-12-03"',
  );
}
