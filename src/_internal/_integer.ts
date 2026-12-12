import { createInvalidOptionError } from './_errors';

/**
 * 省略できる整数の値を確かめて返す。省略されたら 0
 * @param value 値
 * @param name エラーのメッセージに出す名前
 */
export function toInteger(value: number | undefined, name: string): number {
  if (value === undefined) {
    return 0;
  }
  if (!Number.isSafeInteger(value)) {
    throw createInvalidOptionError(name, value, 'an integer');
  }
  return value;
}
