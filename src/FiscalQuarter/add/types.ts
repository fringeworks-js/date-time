/**
 * 四半期に加算する値
 *
 * 負の数を渡すと減算する。省略した単位は 0 として扱う。
 */
export type DurationLike = {
  /**
   * 年数（4つの四半期として加算する）
   */
  years?: number;

  /**
   * 四半期の数
   */
  quarters?: number;
};
