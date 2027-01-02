import { formatIsoInterval } from '../../_internal/_range';
import type { DateTimeRange } from '../types';

/**
 * 範囲を ISO 8601 の範囲の文字列に変換する（`'2026-12-03T20:00:00/2026-12-04T06:00:00'`）
 *
 * 開始または終了がない側は `..` になる（ISO 8601-2）。
 * @param range 日時の範囲
 * @returns ISO 8601 の範囲の文字列
 */
export default function toIsoString(range: DateTimeRange): string {
  return formatIsoInterval(range);
}
