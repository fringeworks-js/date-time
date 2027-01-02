/**
 * 24時を超える時刻に加算する値
 *
 * 負の数を渡すと減算する。省略した単位は 0 として扱う。
 */
export type DurationLike = {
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
   * ミリ秒。計算結果の1秒未満は切り捨てる
   */
  milliseconds?: number;
};
