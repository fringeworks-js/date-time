import { toSecondNumber, toWallClock } from '../../_internal/_dateTime';
import type { DateTime } from '../types';

/**
 * 2つの日時の差を分で求める（`end - start`）
 * 秒の差は小数になる（30秒は `0.5`）。`end` が `start` より前なら負の数になる。
 * 日時は壁時計の値なので、夏時間をまたいでも1日は24時間として数える
 * @param start 始まりの日時
 * @param end 終わりの日時
 * @returns 分の差
 */
export default function getMinutesBetween(
  start: DateTime,
  end: DateTime,
): number {
  return (
    (toSecondNumber(toWallClock(end)) - toSecondNumber(toWallClock(start))) / 60
  );
}
