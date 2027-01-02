import type { Year } from '../../Year/types';
import type { PartialDate } from '../types';

/**
 * 値から年を取得する
 * @param partialDate 年や年月までしか分からない日付
 * @returns 年
 */
export default function getYear(partialDate: PartialDate): Year {
  return Number(partialDate.slice(0, 4));
}
