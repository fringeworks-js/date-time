import type { LinearValue } from '../../_internal/_values';
import { readLinearValue } from '../../_internal/_values';
import type { Year } from '../types';

/**
 * 日付・日時・年月が、その年に入っているか
 * 日時は日付の部分で判定する
 * @param year 年
 * @param value 日付・日時・年月
 * @returns 入っていれば `true`
 */
export default function contains(year: Year, value: LinearValue): boolean {
  return readLinearValue(value).year === year;
}
