/**
 * 日付に足す長さ
 * 負の数を渡すと引く。省いた単位は 0 として扱う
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
   * 週の数（7日として足す）
   */
  weeks?: number;

  /**
   * 日の数
   */
  days?: number;
};
