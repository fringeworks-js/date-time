/**
 * 範囲のオプション
 */
export type RangeOptions = {
  /**
   * 開始
   */
  start?: number;

  /**
   * 終了
   */
  end: number;
};

/**
 * 丸めのオプション
 */
export type RoundOptions = {
  /**
   * 単位
   */
  unit: 'hour' | 'minute';

  /**
   * 間隔
   */
  increment?: number;
};
