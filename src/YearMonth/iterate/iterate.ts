import {
  fromMonthNumberChecked,
  fromYearMonthParts,
  toMonthNumber,
  toYearMonthParts,
  YEAR_MONTH,
} from '../../_internal/_yearMonth';
import type { YearMonth } from '../types';

/**
 * 2つの年月の間の年月を、1か月ずつ順に返す（両端を含む）
 *
 * `start` が `end` より後なら入れ替え、前の年月から順に返す。
 * @param start 開始の年月
 * @param end 終了の年月
 * @returns 年月を返す generator
 */
export default function* iterate(
  start: YearMonth,
  end: YearMonth,
): Generator<YearMonth, void, undefined> {
  const [first, last] = start <= end ? [start, end] : [end, start];
  const lastNumber = toMonthNumber(toYearMonthParts(last));
  for (
    let monthNumber = toMonthNumber(toYearMonthParts(first));
    monthNumber <= lastNumber;
    monthNumber += 1
  ) {
    yield fromYearMonthParts(fromMonthNumberChecked(monthNumber, YEAR_MONTH));
  }
}
