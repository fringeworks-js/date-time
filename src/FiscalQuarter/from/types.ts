/**
 * 四半期にできるオブジェクト
 */
export type Fields = {
  /**
   * 年度（1〜9999）
   */
  fiscalYear: number;

  /**
   * 何番目の四半期か（1〜4）
   */
  quarter: number;
};
