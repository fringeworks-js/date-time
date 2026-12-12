import { assertYearMonthDuration } from '../../_internal/_durationValue';
import type { YearMonthDuration } from '../types';
import type { Parts } from './types';

/**
 * 年月の長さを、年・月に分ける（`15` は `{ years: 1, months: 3 }`）
 * 結果は `Intl.DurationFormat` の `format` にそのまま渡せる
 * @param duration 年月の長さ（月）
 * @returns 年・月
 * @throws {RangeError} 年月の長さが正しくない場合
 */
export default function toParts(duration: YearMonthDuration): Parts {
  assertYearMonthDuration(duration);
  const sign = duration < 0 ? -1 : 1;
  const signed = (value: number) => (value === 0 ? 0 : value * sign);
  const rest = Math.abs(duration);
  return {
    years: signed(Math.floor(rest / 12)),
    months: signed(rest % 12),
  };
}
