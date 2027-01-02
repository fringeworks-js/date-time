import { createInvalidValueError } from '../../_internal/_errors';
import {
  EXTENDED_TIME,
  isValidExtendedTimeParts,
} from '../../_internal/_extendedTime';
import {
  formatTime,
  readTimeFields,
  readTimeString,
} from '../../_internal/_time';
import type { ExtendedTime } from '../types';
import type { Fields } from './types';

/**
 * 期待する形の説明（エラーのメッセージに使う）
 */
const EXPECTED = '"HH:mm" or "HH:mm:ss" (00:00:00-47:59:59)';

/**
 * 文字列・オブジェクトを検証し、24時を超える時刻に変換する
 *
 * 文字列は `'25:30'`・`'25:30:00'` を受け付け、秒まで揃える（1秒未満は切り捨てる）。
 * 日時の文字列は、基準日が決まらないので `RangeError`（`ExtendedTime.fromDateTime` を使う）。
 * オブジェクトは `{ hour, minute?, second? }` を受け付ける。
 * @param value 文字列かオブジェクト
 * @returns 24時を超える時刻
 * @throws {RangeError} 00:00:00〜47:59:59 の時刻に変換できない場合
 */
export default function from(value: string | Fields): ExtendedTime {
  const parts =
    typeof value === 'string'
      ? readTimeString(value)
      : readTimeFields(value, EXTENDED_TIME);
  if (!parts || !isValidExtendedTimeParts(parts)) {
    throw createInvalidValueError(EXTENDED_TIME, value, EXPECTED);
  }
  return formatTime(parts) as ExtendedTime;
}
