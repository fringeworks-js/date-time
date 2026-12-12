import { roundNonNegative, validateRoundOptions } from '../../_internal/_round';
import { toSecondOfDay, wrapToTime } from '../../_internal/_time';
import type { RoundOptions } from '../../types';
import type { Time } from '../types';

/**
 * 時刻を、時・分・秒の刻みに丸める（15分単位など。予約の枠、入力欄の `step`）
 * 刻みは上の単位の始まり（分なら毎時0分）から数える。丸めて24時になれば0時になる（Temporal の `round` と同じ）
 * @param time 時刻
 * @param options 単位・刻み・丸め方（`{ unit: 'minute', increment: 15 }` など。丸め方のデフォルトは四捨五入）
 * @returns 丸めた時刻
 * @throws {RangeError} オプションが正しくない場合
 */
export default function round(time: Time, options: RoundOptions): Time {
  const { step, parent, mode } = validateRoundOptions(options);
  const seconds = toSecondOfDay(time);
  // 上の単位（時なら日、分なら時、秒なら分）の始まり
  const start = Math.floor(seconds / parent) * parent;
  return wrapToTime(start + roundNonNegative(seconds - start, step, mode));
}
