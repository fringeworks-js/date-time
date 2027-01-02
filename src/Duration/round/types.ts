import type { RoundOptions as TimeRoundOptions } from '../../types';
import type { YearMonthOptions } from '../types';

/**
 * 時間の長さを丸めるときのオプション
 *
 * 時刻・日時の `RoundOptions` に、単位の `'millisecond'` と日〜年、年・月の数え方を加えたもの。
 */
export type RoundOptions = YearMonthOptions &
  Omit<TimeRoundOptions, 'unit' | 'increment'> & {
    /**
     * 丸める単位
     */
    unit:
      | TimeRoundOptions['unit']
      | 'millisecond'
      | 'day'
      | 'week'
      | 'month'
      | 'year';

    /**
     * 丸めの間隔（`unit` が `'millisecond'` で `10` なら1/100秒単位）
     *
     * 1つ大きい単位を割り切れる数にする（時は24、分・秒は60、ミリ秒は1000を割り切れ、それより小さい数）。
     * 日・週・月・年では `1` だけ。デフォルトは `1`。
     */
    increment?: number;
  };
