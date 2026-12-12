import type { YearMonth } from '../YearMonth/types';

/**
 * 年月の範囲（両端を含む。`{ start: '2026-04', end: '2027-03' }`）
 * 開いた範囲は、`start`・`end` を `null` にして表す。`start` は `end` より後にならない。
 * 外から来た値は `YearMonthRange.from` か `YearMonthRange.isValid` で確かめてから使う
 */
export type YearMonthRange = {
  /**
   * 始まりの年月（含む）。`null` なら始まりが無い
   */
  start: YearMonth | null;

  /**
   * 終わりの年月（含む）。`null` なら終わりが無い
   */
  end: YearMonth | null;
};

/**
 * 両端がある年月の範囲
 * `FiscalYear.getYearMonthRange` などが返す。そのまま `YearMonthRange` として渡せる
 */
export type Bounded = {
  /**
   * 始まりの年月（含む）
   */
  start: YearMonth;

  /**
   * 終わりの年月（含む）
   */
  end: YearMonth;
};
