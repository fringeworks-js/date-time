import type { YearMonth } from '../YearMonth/types';

/**
 * 年月の範囲（両端を含む。`{ start: '2026-04', end: '2027-03' }`）
 *
 * 開始または終了のない範囲は、`start`・`end` を `null` にして表す。`start` は `end` より後にならない。
 * 外部から受け取った値は `YearMonthRange.from` か `YearMonthRange.isValid` で検証してから使う。
 */
export type YearMonthRange = {
  /**
   * 開始の年月（含む）。開始のない範囲では `null`
   */
  start: YearMonth | null;

  /**
   * 終了の年月（含む）。終了のない範囲では `null`
   */
  end: YearMonth | null;
};

/**
 * 開始と終了のある年月の範囲
 *
 * `FiscalYear.getYearMonthRange` などが返す。そのまま `YearMonthRange` として渡すことができる。
 */
export type Bounded = {
  /**
   * 開始の年月（含む）
   */
  start: YearMonth;

  /**
   * 終了の年月（含む）
   */
  end: YearMonth;
};
