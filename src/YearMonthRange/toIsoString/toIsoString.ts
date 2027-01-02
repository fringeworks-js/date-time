import { formatIsoInterval } from '../../_internal/_range';
import type { YearMonthRange } from '../types';

/**
 * 範囲を ISO 8601 の範囲の文字列に変換する（`'2026-04/2027-03'`）
 *
 * 開始または終了がない側は `..` になる（ISO 8601-2）。
 * @param range 年月の範囲
 * @returns ISO 8601 の範囲の文字列
 */
export default function toIsoString(range: YearMonthRange): string {
  return formatIsoInterval(range);
}
