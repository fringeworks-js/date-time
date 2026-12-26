import { roundSigned } from '../../_internal/_duration';
import { assertDuration } from '../../_internal/_durationValue';
import { validateDurationRoundOptions } from '../../_internal/_round';
import type { Duration } from '../types';
import type { RoundOptions } from './types';

/**
 * 長さを、時・分・秒・ミリ秒の刻みに丸める（勤怠の15分単位の切り捨て、競技の記録の1/100秒単位など）
 * 長さ全体を 0 から数えて丸める（Temporal の `Duration#round` と同じ）。
 * 負の長さでは、`floor` は短い（より負の）方へ、`trunc` は 0 の方へ、`halfExpand` は 0 から遠い方へ寄せる
 * @param duration 長さ（ミリ秒）
 * @param options 単位・刻み・丸め方（`{ unit: 'minute', increment: 15, mode: 'floor' }` など。丸め方のデフォルトは四捨五入）
 * @returns 丸めた長さ
 * @throws {RangeError} 長さ・オプションが正しくない場合
 */
export default function round(
  duration: Duration,
  options: RoundOptions,
): Duration {
  assertDuration(duration);
  const { step, mode } = validateDurationRoundOptions(options);
  return roundSigned(duration, step, mode);
}
