import type { DayOfWeek } from '../types';

/**
 * `DayOfWeek.isWeekend` のオプション
 */
export type IsWeekendOptions = {
  /**
   * 週末の曜日（ISO 8601 の 1〜7。日曜は `0` も受け付ける）
   *
   * デフォルトは `[6, 7]`（土日）。金土が週末の地域では `[5, 6]` を渡す。
   */
  weekend?: readonly (DayOfWeek | 0)[];
};
