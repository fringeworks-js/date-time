import type { CalendarDate } from '../../CalendarDate/types';
import type { Bounded } from '../types';

/**
 * `DateTimeRange.splitByDate` のオプション
 */
export type SplitByDateOptions = {
  /**
   * 日付が変わる時刻（0〜23 の整数）
   *
   * `5` なら、各日を5時〜翌5時として分ける。デフォルトは `0`。
   */
  dayStartHour?: number;
};

/**
 * 日ごとに分けた範囲
 */
export type DatePart = {
  /**
   * 日付
   */
  date: CalendarDate;

  /**
   * その日に含まれる部分の範囲
   */
  range: Bounded;
};
