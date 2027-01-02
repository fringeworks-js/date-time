import { isInstant } from '../../_internal/_instant';
import type { Instant } from '../types';

/**
 * 値が `'YYYY-MM-DDTHH:mm:ss.sssZ'` 形式の、実在するタイムスタンプかどうか
 *
 * ミリ秒のない形式・オフセット付きは `false`（`from` で変換できる）。
 * @param value 判定する値
 * @returns タイムスタンプなら `true`（型を `Instant` に絞り込む）
 */
export default function isValid(value: unknown): value is Instant {
  return isInstant(value);
}
