import type { WeekStartOptions } from '../../types';

/**
 * 月のカレンダーの週の並びのオプション
 */
export type GetWeeksOptions = WeekStartOptions & {
  /**
   * 月の外の日（最初と最後の週の、前後の月の日）を何にするか
   * - `'date'`: 前後の月の日付（デフォルト）。薄く表示するカレンダーにそのまま使える
   * - `'null'`: `null`
   */
  outsideDays?: 'date' | 'null';
};
