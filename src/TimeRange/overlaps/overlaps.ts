import { toDaySegments } from '../../_internal/_timeRange';
import type { TimeRange } from '../types';

/**
 * 2つの範囲が重なるか（共通の時間に長さがあるか。端が接しているだけなら重ならない）
 * 日をまたぐ範囲も、毎日繰り返す時間帯として判定する
 * @param a 時刻の範囲
 * @param b 時刻の範囲
 * @returns 重なれば `true`
 */
export default function overlaps(a: TimeRange, b: TimeRange): boolean {
  const segmentsB = toDaySegments(b);
  return toDaySegments(a).some(([startA, endA]) =>
    segmentsB.some(
      ([startB, endB]) => Math.max(startA, startB) < Math.min(endA, endB),
    ),
  );
}
