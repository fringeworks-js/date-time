import { assertYearNumber } from '../../_internal/_fiscal';
import {
  WEEK,
  getWeeksInYear as getWeeksInYearOf,
} from '../../_internal/_week';

/**
 * 週の年にある ISO 週の数
 * @param weekYear 週の年（1〜9999）
 * @returns 52 か 53
 * @throws {RangeError} 1〜9999 の整数でない場合
 */
export default function getWeeksInYear(weekYear: number): number {
  assertYearNumber(weekYear, WEEK);
  return getWeeksInYearOf(weekYear);
}
