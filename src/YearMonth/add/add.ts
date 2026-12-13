import { toInteger } from '../../_internal/_integer';
import type { NoExtraKeys } from '../../_internal/_types';
import {
  fromMonthNumberChecked,
  fromYearMonthParts,
  toMonthNumber,
  toYearMonthParts,
  YEAR_MONTH,
} from '../../_internal/_yearMonth';
import type { YearMonth } from '../types';
import type { DurationLike } from './types';

/**
 * 年月に年・月を足す（負の数で引く）
 * 日を持たないので、月末の問題は起きない
 * @param yearMonth 年月
 * @param duration 足す長さ（`{ months: 1 }` など）。型に無い単位は型エラーになる（実行時は無視する）
 * @returns 足した年月
 * @throws {RangeError} 整数でない長さを渡した場合や、0001〜9999 年を外れる場合
 */
export default function add<D extends DurationLike>(
  yearMonth: YearMonth,
  duration: NoExtraKeys<D, DurationLike>,
): YearMonth {
  const months =
    toInteger(duration.years, 'years') * 12 +
    toInteger(duration.months, 'months');
  return fromYearMonthParts(
    fromMonthNumberChecked(
      toMonthNumber(toYearMonthParts(yearMonth)) + months,
      YEAR_MONTH,
    ),
  );
}
