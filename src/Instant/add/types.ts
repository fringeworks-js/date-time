/**
 * タイムスタンプに加算する値
 *
 * 負の数を渡すと減算する。省略した単位は 0 として扱う。
 * 実際の経過時間なので、日・月・年は指定できない（夏時間の切り替えがある日は23・25時間になるため。暦で加算するときは、日時に変換してから加算する）。
 */
export type DurationLike = {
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
   * ミリ秒
   */
  milliseconds?: number;
};
