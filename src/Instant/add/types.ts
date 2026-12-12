/**
 * 瞬間に足す長さ
 * 負の数を渡すと引く。省いた単位は 0 として扱う。
 * 実際の経過時間なので、日・月・年は無い（夏時間で1日が23・25時間になる。暦で足すときは日時にしてから足す）
 */
export type DurationLike = {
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
   * ミリ秒の数
   */
  milliseconds?: number;
};
