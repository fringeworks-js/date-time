/**
 * 日付に加算する値
 *
 * 負の数を渡すと減算する。省略した単位は 0 として扱う。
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
   * 週数（1週を7日として加算する）
   */
  weeks?: number;

  /**
   * 日数
   */
  days?: number;
};
