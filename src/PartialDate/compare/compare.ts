import type { PartialDate } from '../types';

/**
 * 2つの精度が分からない日付の前後を、文字列の順で比べる
 * 同じ所では精度の低い方が先（`'2025-12-31'` < `'2026'` < `'2026-12'` < `'2026-12-03'` < `'2027'`）。
 * どちらが早い日かの判定ではない（`'2026'` と `'2026-06-01'` はどちらが前とも言えない）。判定は `getRange` を使う
 * @param a 精度が分からない日付
 * @param b 精度が分からない日付
 * @returns `a` が前なら `-1`、同じなら `0`、後なら `1`
 */
export default function compare(a: PartialDate, b: PartialDate): -1 | 0 | 1 {
  if (a === b) {
    return 0;
  }
  return a < b ? -1 : 1;
}
