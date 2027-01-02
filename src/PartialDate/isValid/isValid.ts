import { isPartialDate } from '../../_internal/_partialDate';
import type { PartialDate } from '../types';

/**
 * 値が `'YYYY'`・`'YYYY-MM'`・`'YYYY-MM-DD'` のいずれかの形式で、実在するかどうか
 * @param value 判定する値
 * @returns 年や年月までしか分からない日付なら `true`
 */
export default function isValid(value: unknown): value is PartialDate {
  return isPartialDate(value);
}
