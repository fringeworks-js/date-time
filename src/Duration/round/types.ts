import type { RoundOptions as TimeRoundOptions } from '../../types';

/**
 * 長さの丸めのオプション
 * 時刻・日時の `RoundOptions` に、単位の `'millisecond'` を足したもの
 */
export type RoundOptions = Omit<TimeRoundOptions, 'unit' | 'increment'> & {
  /**
   * 丸める単位
   */
  unit: TimeRoundOptions['unit'] | 'millisecond';

  /**
   * 刻み（`unit` が `'millisecond'` で `10` なら1/100秒単位）
   * 上の単位を割り切れる数にする（時は24、分・秒は60、ミリ秒は1000を割り切れ、それより小さい数）。デフォルトは `1`
   */
  increment?: number;
};
