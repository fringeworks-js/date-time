import { intersectExclusive } from '../../_internal/_range';
import type { DateTimeRange } from '../types';

/**
 * 2つの範囲が重なるか（予約の重なりなど）
 * 共通の時間に長さがあるときだけ重なる。端が接しているだけ（9〜10時と10〜11時）や、長さ0の範囲は重ならない
 * @param a 日時の範囲
 * @param b 日時の範囲
 * @returns 重なれば `true`
 */
export default function overlaps(a: DateTimeRange, b: DateTimeRange): boolean {
  return intersectExclusive(a, b) !== undefined;
}
