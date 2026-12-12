/**
 * 年月の長さにできるオブジェクト
 * Temporal の `Duration` もそのまま渡せる（週〜ナノ秒が 0 でなければ `RangeError`）
 */
export type Fields = {
  /**
   * 年の数
   */
  years?: number;

  /**
   * 月の数
   */
  months?: number;

  /**
   * 週の数（0 だけを受け付ける）
   */
  weeks?: number;

  /**
   * 日の数（0 だけを受け付ける）
   */
  days?: number;

  /**
   * 時の数（0 だけを受け付ける）
   */
  hours?: number;

  /**
   * 分の数（0 だけを受け付ける）
   */
  minutes?: number;

  /**
   * 秒の数（0 だけを受け付ける）
   */
  seconds?: number;

  /**
   * ミリ秒の数（0 だけを受け付ける）
   */
  milliseconds?: number;

  /**
   * マイクロ秒の数（0 だけを受け付ける）
   */
  microseconds?: number;

  /**
   * ナノ秒の数（0 だけを受け付ける）
   */
  nanoseconds?: number;
};
