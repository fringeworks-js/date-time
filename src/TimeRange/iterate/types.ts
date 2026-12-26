/**
 * 時刻の範囲を刻む長さ
 * 省いた単位は 0 として扱う。合計は正の長さにする
 */
export type Step = {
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
   * ミリ秒の数。`Duration` を渡すときに使う。秒までの値を返すので、1000 の倍数にする
   */
  milliseconds?: number;
};
