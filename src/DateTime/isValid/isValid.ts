import { isDateTime } from '../../_internal/_dateTime';
import type { DateTime } from '../types';

/**
 * 値が日時の持つ形（`'YYYY-MM-DDTHH:MM:SS'`）で、実在する日時か
 * 秒の無い形・空白の区切り・1秒より細かい値・タイムゾーン付きは `false`（`from` で揃える）
 * @param value 確かめる値
 * @returns 日時なら `true`（型を `DateTime` に絞り込む）
 */
export default function isValid(value: unknown): value is DateTime {
  return isDateTime(value);
}
