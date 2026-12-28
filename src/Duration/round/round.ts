import { roundSigned } from '../../_internal/_duration';
import { roundToYearMonth } from '../../_internal/_durationCalendar';
import { assertDuration } from '../../_internal/_durationValue';
import { validateDurationRoundOptions } from '../../_internal/_round';
import type { Duration } from '../types';
import type { RoundOptions } from './types';

/**
 * 長さを、年〜ミリ秒の単位に丸める（勤怠の15分単位の切り捨て、競技の記録の1/100秒単位、「約3年」など）
 * 長さ全体を 0 から数えて丸める（Temporal の `Duration#round` と同じ）。
 * 負の長さでは、`floor` は短い（より負の）方へ、`trunc` は 0 の方へ、`halfExpand` は 0 から遠い方へ寄せる
 *
 * 年・月は、`toParts` の `largestUnit: 'year'` と同じ数え方の区切りに丸める（`relativeTo` があれば実際の暦、無ければ決まった日数）。
 * 四捨五入の境は、前後の区切りの真ん中（31日の月なら16日から切り上げ）。
 * 結果を `toParts` で分けるときは、同じ数え方のオプションを渡す
 * @param duration 長さ（ミリ秒）
 * @param options 単位・刻み・丸め方（`{ unit: 'minute', increment: 15, mode: 'floor' }` など。丸め方のデフォルトは四捨五入）と、年・月の数え方
 * @returns 丸めた長さ
 * @throws {RangeError} 長さ・オプションが正しくない場合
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
