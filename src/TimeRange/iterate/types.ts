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
};
