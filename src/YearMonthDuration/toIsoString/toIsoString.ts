import { assertYearMonthDuration } from '../../_internal/_durationValue';
import type { YearMonthDuration } from '../types';

/**
 * 年月の長さを ISO 8601 の長さの文字列にする（`15` は `'P1Y3M'`、`12` は `'P1Y'`）
 * 0 は `'P0M'`、負の長さは `'-P1Y3M'`
 * @param duration 年月の長さ（月）
 * @returns ISO 8601 の長さの文字列
 * @throws {RangeError} 年月の長さが正しくない場合
 */
export default function toIsoString(duration: YearMonthDuration): string {
  assertYearMonthDuration(duration);
  if (duration === 0) {
    return 'P0M';
  }
  const rest = Math.abs(duration);
  const years = Math.floor(rest / 12);
  const months = rest % 12;
  const text =
    (years > 0 ? `${String(years)}Y` : '') +
    (months > 0 ? `${String(months)}M` : '');
  return `${duration < 0 ? '-' : ''}P${text}`;
}
