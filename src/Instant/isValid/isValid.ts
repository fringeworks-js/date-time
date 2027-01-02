import { isInstant } from '../../_internal/_instant';
import type { Instant } from '../types';

/**
 * 値が瞬間の持つ形（`'YYYY-MM-DDTHH:mm:ss.sssZ'`）で、実在する瞬間か
 * ミリ秒の無い形・オフセット付きは `false`（`from` で揃える）
 * @param value 確かめる値
 * @returns 瞬間なら `true`（型を `Instant` に絞り込む）
 */
export default function isValid(value: unknown): value is Instant {
  return isInstant(value);
}
