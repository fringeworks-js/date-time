import type { Quarter } from '../types';

/**
 * 値が四半期の番号（1〜4 の整数）かどうか
 * @param value 判定する値
 * @returns 四半期の番号なら `true`
 */
export default function isValid(value: unknown): value is Quarter {
  return value === 1 || value === 2 || value === 3 || value === 4;
}
