import { toSecondOfDay } from '../../_internal/_time';
import type { Time } from '../types';

/**
 * 2つの時刻の差（分。`end - start`）
 *
 * 秒の差は小数になる（30秒は `0.5`）。`end` が `start` より前なら負の数になる（23:00 から 01:00 は −1320）。
 * 日付をまたぐ長さ（睡眠時間など）は `TimeRange` で求める。
 * @param start 開始時刻
 * @param end 終了時刻
 * @returns 差（分）
 */
export default function getMinutesBetween(start: Time, end: Time): number {
  return (toSecondOfDay(end) - toSecondOfDay(start)) / 60;
}
