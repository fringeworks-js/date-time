/**
 * 24時を超える時刻に足す長さ
 * 負の数を渡すと引く。省いた単位は 0 として扱う
 */
export type DurationLike = {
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
   * ミリ秒の数。足した結果の1秒に満たない分は切り捨てる
   */
  milliseconds?: number;
};
