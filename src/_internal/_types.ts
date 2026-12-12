import type { CalendarDate } from '../CalendarDate/types';
import type { YearMonth } from '../YearMonth/types';

/**
 * 曜日（ISO 8601。1 が月曜、7 が日曜）
 * `DayOfWeek` の名前空間を作るときに、その型として公開する
 */
export type DayOfWeek = 1 | 2 | 3 | 4 | 5 | 6 | 7;

/**
 * 月（1〜12）
 * `Month` の名前空間を作るときに、その型として公開する
 */
export type Month = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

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
