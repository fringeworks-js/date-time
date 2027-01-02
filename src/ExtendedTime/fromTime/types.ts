/**
 * `ExtendedTime.fromTime` のオプション
 */
export type FromTimeOptions = {
  /**
   * 日付が変わる時刻（0〜23 の整数）
   *
   * この時刻より前は前日の続きとして、24時間を加算する（`5` なら `'01:30:00'` は `'25:30:00'`）。
   * デフォルトは `0`（時刻をそのまま返す）。
   */
  dayStartHour?: number;
};
