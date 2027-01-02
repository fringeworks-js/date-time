import {
  fromSecondNumberChecked,
  toSecondNumber,
  toWallClock,
} from '../../_internal/_dateTime';
import { roundNonNegative, validateRoundOptions } from '../../_internal/_round';
import type { RoundOptions } from '../../types';
import type { DateTime } from '../types';

/**
 * 日時を、時・分・秒の単位で丸める（15分単位など）
 *
 * 丸めの間隔は、1つ大きい単位の0（分なら毎時0分）から数える。丸めて24時になると、翌日の0時になる（Temporal の `round` と同じ）。
 * @param dateTime 日時
 * @param options 単位・丸めの間隔・丸め方（`{ unit: 'minute', increment: 15 }` など。丸め方のデフォルトは四捨五入）
 * @returns 丸めた日時
 * @throws {RangeError} オプションが不正な場合や、9999年を超える場合
 */
export default function round(
  dateTime: DateTime,
  options: RoundOptions,
): DateTime {
  const { step, parent, mode } = validateRoundOptions(options);
  const secondNumber = toSecondNumber(toWallClock(dateTime));
  // 上の単位（時なら日、分なら時、秒なら分）の始まり
  const start = Math.floor(secondNumber / parent) * parent;
  return fromSecondNumberChecked(
    start + roundNonNegative(secondNumber - start, step, mode),
  );
}
