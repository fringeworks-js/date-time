/**
 * 年月の長さを年・月に分けた結果
 * 負の長さでは、どちらも負の数（か 0）になる
 */
export type Parts = {
  /**
   * 年の数
   */
  years: number;

  /**
   * 月の数（0〜11）
   */
  months: number;
};
