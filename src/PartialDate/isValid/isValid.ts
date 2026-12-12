import { isPartialDate } from '../../_internal/_partialDate';
import type { PartialDate } from '../types';

/**
 * 値が `'YYYY'`・`'YYYY-MM'`・`'YYYY-MM-DD'` のどれかで、実在する値か
 * @param value 確かめる値
 * @returns 精度が分からない日付なら `true`
 */
export default function isValid(value: unknown): value is PartialDate {
  return isPartialDate(value);
}
