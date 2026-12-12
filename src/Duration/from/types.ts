/**
 * 長さにできるオブジェクト
 * Temporal の `Duration` もそのまま渡せる（年・月が 0 でなければ `RangeError`、1秒より細かい値は切り捨てる）
 */
export type Fields = {
  /**
   * 週の数
   */
  weeks?: number;

  /**
   * 日の数
   */
  days?: number;

  /**
   * 時の数
   */
  hours?: number;

  /**
   * 分の数
   */
  minutes?: number;

  /**
   * 秒の数
   */
  seconds?: number;

  /**
   * ミリ秒の数（秒より細かい部分は切り捨てる）
   */
  milliseconds?: number;

  /**
   * マイクロ秒の数（秒より細かい部分は切り捨てる）
   */
  microseconds?: number;

  /**
   * ナノ秒の数（秒より細かい部分は切り捨てる）
   */
  nanoseconds?: number;

  /**
   * 年の数（Temporal の `Duration` が持つ。0 だけを受け付ける）
   */
  years?: number;

  /**
   * 月の数（Temporal の `Duration` が持つ。0 だけを受け付ける）
   */
  months?: number;
};
