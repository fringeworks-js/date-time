import { formatIsoInterval } from '../../_internal/_range';
import type { DateRange } from '../types';

/**
 * 範囲を ISO 8601 の範囲の文字列に変換する（`'2026-12-01/2026-12-07'`）
 *
 * 開始または終了がない側は `..` になる（ISO 8601-2。`'2026-12-01/..'`）。
 * @param range 日付の範囲
 * @returns ISO 8601 の範囲の文字列
 */
export default function toIsoString(range: DateRange): string {
  return formatIsoInterval(range);
}
