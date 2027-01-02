/**
 * 時間の長さに変換できるオブジェクト
 *
 * Temporal の `Duration` もそのまま渡すことができる（年・月が 0 でなければ `RangeError`。1ミリ秒未満は切り捨てる）。
 */
export type Fields = {
  /**
   * 週数
   */
  weeks?: number;

  /**
   * 日数
   */
  days?: number;

  /**
   * 時間
   */
  hours?: number;

  /**
   * 分
   */
  minutes?: number;

  /**
   * 秒
   */
  seconds?: number;

  /**
   * ミリ秒
   */
  milliseconds?: number;

  /**
   * マイクロ秒（1ミリ秒未満は切り捨てる）
   */
  microseconds?: number;

  /**
   * ナノ秒（1ミリ秒未満は切り捨てる）
   */
  nanoseconds?: number;

  /**
   * 年数（Temporal の `Duration` が持つ。0 だけを受け付ける）
   */
  years?: number;

  /**
   * 月数（Temporal の `Duration` が持つ。0 だけを受け付ける）
   */
  months?: number;
};
