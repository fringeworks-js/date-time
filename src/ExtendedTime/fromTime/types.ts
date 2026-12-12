/**
 * `ExtendedTime.fromTime` のオプション
 */
export type FromTimeOptions = {
  /**
   * 1日の区切りの時（0〜23 の整数）
   * 区切りより前の時刻は前の日の続きとして24時を足す（`5` なら `'01:30:00'` は `'25:30:00'`）。
   * デフォルトは `0`（区切りなし。時刻をそのまま返す）
   */
  dayStartHour?: number;
};
