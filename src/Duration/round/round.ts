import { roundSigned } from '../../_internal/_duration';
import { roundToYearMonth } from '../../_internal/_durationCalendar';
import { assertDuration } from '../../_internal/_durationValue';
import { validateDurationRoundOptions } from '../../_internal/_round';
import type { Duration } from '../types';
import type { RoundOptions } from './types';

/**
 * 時間の長さを、年〜ミリ秒の単位で丸める（勤務時間の15分単位の切り捨て、記録の1/100秒単位、「約3年」など）
 *
 * 全体を 0 から数えて丸める（Temporal の `Duration#round` と同じ）。
 * 負の値では、`floor` は小さい方へ、`trunc` は 0 の方へ、`halfExpand` は 0 から遠い方へ丸める。
 *
 * 年・月は、`toParts` の `largestUnit: 'year'` と同じ数え方で丸める（`relativeTo` があれば実際の暦、なければ固定の日数）。
 * 四捨五入は、前後の区切りの中間を境にする（31日の月なら16日から切り上げ）。
 * 結果を `toParts` で分けるときは、同じ数え方のオプションを渡す。
 * @param duration 時間の長さ（ミリ秒）
 * @param options 単位・丸めの間隔・丸め方（`{ unit: 'minute', increment: 15, mode: 'floor' }` など。丸め方のデフォルトは四捨五入）と、年・月の数え方
 * @returns 丸めた時間の長さ
 * @throws {RangeError} 時間の長さ・オプションが不正な場合
 */
export default function round(
  duration: Duration,
  options: RoundOptions,
): Duration {
  assertDuration(duration);
  const { step, mode } = validateDurationRoundOptions(options);
  const { unit } = options;
  return unit === 'year' || unit === 'month'
    ? roundToYearMonth(duration, unit, mode, true, options)
    : roundSigned(duration, step, mode);
}
