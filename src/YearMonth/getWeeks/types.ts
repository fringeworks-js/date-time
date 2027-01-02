import type { WeekStartOptions } from '../../types';

/**
 * カレンダーの週の並びのオプション
 */
export type GetWeeksOptions = WeekStartOptions & {
  /**
   * 月の外の日（最初と最後の週に含まれる、前後の月の日）の値
   *
   * - `'date'`: 前後の月の日付（デフォルト）。前後の月の日を薄く表示するカレンダーに使用することができる
   * - `'null'`: `null`
   */
  outsideDays?: 'date' | 'null';
};
