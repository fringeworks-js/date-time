/**
 * 日時に加算する値
 *
 * 負の数を渡すと減算する。省略した単位は 0 として扱う。単位ごとに符号が異なってもよい。
 */
export type DurationLike = {
  /**
   * 年数
   */
  years?: number;

  /**
   * 月数
   */
  months?: number;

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
   * ミリ秒。計算結果の1秒未満は切り捨てる
   */
  milliseconds?: number;
};
