/**
 * 24時を超える時刻にできるオブジェクト
 */
export type Fields = {
  /**
   * 時（0〜47）
   */
  hour: number;

  /**
   * 分（0〜59）。省略すると 0
   */
  minute?: number;

  /**
   * 秒（0〜59）。省略すると 0
   */
  second?: number;
};
