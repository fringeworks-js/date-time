import { formatIsoInterval } from '../../_internal/_range';
import type { DateRange } from '../types';

/**
 * 範囲を ISO 8601 の範囲の文字列にする（`'2026-12-01/2026-12-07'`）
 * 開いた端は `..`（ISO 8601-2。`'2026-12-01/..'`）
 * @param range 日付の範囲
 * @returns ISO 8601 の範囲の文字列
 */
export default function toIsoString(range: DateRange): string {
  return formatIsoInterval(range);
}
