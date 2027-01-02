import { isWeek } from '../../_internal/_week';
import type { Week } from '../types';

/**
 * 値が `'YYYY-Www'` 形式の、その年に実在する週かどうか
 *
 * 2027年は52週なので、`'2027-W53'` は `false`。
 * @param value 判定する値
 * @returns 週なら `true`（型を `Week` に絞り込む）
 */
export default function isValid(value: unknown): value is Week {
  return isWeek(value);
}
