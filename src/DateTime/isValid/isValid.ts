import { isDateTime } from '../../_internal/_dateTime';
import type { DateTime } from '../types';

/**
 * 値が `'YYYY-MM-DDTHH:mm:ss'` 形式の、実在する日時かどうか
 *
 * 秒のない形式・空白区切り・1秒未満を含む値・タイムゾーン付きは `false`（`from` で変換できる）。
 * @param value 判定する値
 * @returns 日時なら `true`（型を `DateTime` に絞り込む）
 */
export default function isValid(value: unknown): value is DateTime {
  return isDateTime(value);
}
