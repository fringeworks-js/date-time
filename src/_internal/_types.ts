import type { CalendarDate } from '../CalendarDate/types';
import type { YearMonth } from '../YearMonth/types';
import type { Brand } from './_brand';

/**
 * 日付の範囲（両端を含む）
 * `DateRange` の名前空間を作るときに、その型として公開する
 */
export type DateRange = {
  /**
   * 始まりの日（含む）
   */
  start: CalendarDate;

  /**
   * 終わりの日（含む）
   */
  end: CalendarDate;
};

/**
 * 年月の範囲（両端を含む）
 * `YearMonthRange` の名前空間を作るときに、その型として公開する
 */
export type YearMonthRange = {
  /**
   * 始まりの年月（含む）
   */
  start: YearMonth;

  /**
   * 終わりの年月（含む）
   */
  end: YearMonth;
};

/**
 * 精度が分からない日付のうち、年だけの値（`'2026'`）
 * 名前空間は作らず、`PartialDate` の型の一部としてだけ使う
 */
export type PartialDateYear = Brand<string, 'PartialDateYear'>;
