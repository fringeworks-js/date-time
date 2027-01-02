import type { PartialDate } from '../types';

/**
 * 2つの値を、文字列の順で比較する
 *
 * 途中まで同じなら、短い方が前になる（`'2025-12-31'` < `'2026'` < `'2026-12'` < `'2026-12-03'` < `'2027'`）。
 * 日付の前後を判定するものではない（`'2026'` と `'2026-06-01'` は、どちらが前かを決めることはできない）。判定には `getRange` を使う。
 * @param a 年や年月までしか分からない日付
 * @param b 年や年月までしか分からない日付
 * @returns `a` が前なら `-1`、同じなら `0`、後なら `1`
 */
export default function compare(a: PartialDate, b: PartialDate): -1 | 0 | 1 {
  if (a === b) {
    return 0;
  }
  return a < b ? -1 : 1;
}
