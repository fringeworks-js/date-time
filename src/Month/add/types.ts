/**
 * 月に加算する値
 *
 * 負の数を渡すと減算する。省略した単位は 0 として扱う。
 */
export type DurationLike = {
  /**
   * 月数
   */
  months?: number;
};
