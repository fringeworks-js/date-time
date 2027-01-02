/**
 * 日時を返す間隔
 *
 * 省略した単位は 0 として扱う。合計は 0 より大きくする（1日は24時間として数える）。
 */
export type Step = {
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
   * ミリ秒。`Duration` を渡すときに使う。返す値は秒までなので、1000 の倍数にする
   */
  milliseconds?: number;
};
