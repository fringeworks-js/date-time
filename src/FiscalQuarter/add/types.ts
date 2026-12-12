/**
 * 四半期に足す長さ
 * 負の数を渡すと引く。省いた単位は 0 として扱う
 */
export type DurationLike = {
  /**
   * 年の数（4つの四半期として足す）
   */
  years?: number;

  /**
   * 四半期の数
   */
  quarters?: number;
};
