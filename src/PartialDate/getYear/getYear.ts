import type { Year } from '../../Year/types';
import type { PartialDate } from '../types';

/**
 * 精度が分からない日付の年の数
 * @param partialDate 精度が分からない日付
 * @returns 年
 */
export default function getYear(partialDate: PartialDate): Year {
  return Number(partialDate.slice(0, 4));
}
