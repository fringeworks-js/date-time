import { toSecondNumber, toWallClock } from '../../_internal/_dateTime';
import type { DateTime } from '../types';

/**
 * 2つの日時の差（分。`end - start`）
 *
 * 秒の差は小数になる（30秒は `0.5`）。`end` が `start` より前なら負の数になる。
 * 日時はタイムゾーンを持たないので、夏時間の切り替えがある日も24時間として数える。
 * @param start 開始日時
 * @param end 終了日時
 * @returns 差（分）
 */
export default function getMinutesBetween(
  start: DateTime,
  end: DateTime,
): number {
  return (
    (toSecondNumber(toWallClock(end)) - toSecondNumber(toWallClock(start))) / 60
  );
}
