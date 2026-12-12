import { isWeek } from '../../_internal/_week';
import type { Week } from '../types';

/**
 * 値が週の持つ形（`'YYYY-Www'`）で、その年に実在する週か
 * `'2027-W53'` は2027年が52週なので `false`
 * @param value 確かめる値
 * @returns 週なら `true`（型を `Week` に絞り込む）
 */
export default function isValid(value: unknown): value is Week {
  return isWeek(value);
}
