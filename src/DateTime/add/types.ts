/**
 * 日時に足す長さ
 * 負の数を渡すと引く。省いた単位は 0 として扱う。単位ごとに符号が違ってもよい
 */
export type DurationLike = {
  /**
   * 年の数
   */
  years?: number;

  /**
   * 月の数
   */
  months?: number;

  /**
   * 週の数
   */
  weeks?: number;

  /**
   * 日の数
   */
  days?: number;

  /**
   * 時間の数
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
