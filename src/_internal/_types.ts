import type { CalendarDate } from '../CalendarDate/types';

/**
 * 曜日（ISO 8601。1 が月曜、7 が日曜）
 * `DayOfWeek` の名前空間を作るときに、その型として公開する
 */
export type DayOfWeek = 1 | 2 | 3 | 4 | 5 | 6 | 7;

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
