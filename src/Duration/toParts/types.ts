import type { RoundingMode } from '../../types';
import type { YearMonthOptions } from '../types';

/**
 * `Duration.toParts` で選べる、いちばん大きい単位
 */
export type LargestUnit =
  | 'millisecond'
  | 'second'
  | 'minute'
  | 'hour'
  | 'day'
  | 'week'
  | 'month'
  | 'year';

/**
 * `Duration.toParts` で選べる、いちばん小さい単位（`LargestUnit` と同じ）
 */
export type SmallestUnit = LargestUnit;

/**
 * `Duration.toParts` のオプション
 * 単位を実行時に選ぶ変数の型には、`ToPartsOptions<LargestUnit>` のように選びうる単位を渡す（省略すると時・日・週）
 */
export type ToPartsOptions<U extends LargestUnit = 'hour' | 'day' | 'week'> =
  YearMonthOptions & {
    /**
     * いちばん大きい単位。これより大きい単位には繰り上げない
     * デフォルトは `'hour'`（勤務時間の合計 `160:30` を日に分けない）。
     * `'minute'` なら、125分30秒を `{ minutes: 125, seconds: 30, milliseconds: 0 }` のまま返す
     */
    largestUnit?: U;

    /**
     * いちばん小さい単位。この単位に丸めてから分け、これより小さい単位は 0 にする
     * `largestUnit` より大きい単位と、`largestUnit` が `'year'`・`'month'` のときの `'week'` は選べない。
     * デフォルトは `'millisecond'`（丸めない）
     */
    smallestUnit?: SmallestUnit;

    /**
     * `smallestUnit` に丸めるときの丸め方。デフォルトは `'trunc'`（切り捨て）
     * 年・月の四捨五入（`'halfExpand'`）は、前後の区切りの真ん中を境にする（31日の月なら16日から切り上げ）
     */
    roundingMode?: RoundingMode;
  };

/**
 * 長さを単位に分けた結果
 * `largestUnit` より大きい単位は持たない。負の長さでは、すべての部分が負の数（か 0）になる。
 * `U` は `largestUnit` の値。`'minute'` なら、分・秒・ミリ秒だけになる
 */
export type Parts<U extends LargestUnit = 'hour' | 'day' | 'week'> =
  U extends 'millisecond'
    ? Pick<HourParts, 'milliseconds'>
    : U extends 'second'
      ? Pick<HourParts, 'seconds' | 'milliseconds'>
      : U extends 'minute'
        ? Pick<HourParts, 'minutes' | 'seconds' | 'milliseconds'>
        : U extends 'month'
          ? MonthParts
          : U extends 'year'
            ? YearParts
            : HourParts;

/**
 * 月から分けた結果（週には分けない）
 */
type MonthParts = {
  /**
   * 月の数（`largestUnit: 'year'` のときは 0〜11。`monthOverflow: 'month'` なら 12 以上にもなる）
   */
  months: number;

  /**
   * 日の数
   */
  days: number;
} & Pick<HourParts, 'hours' | 'minutes' | 'seconds' | 'milliseconds'>;

/**
 * 年から分けた結果（週には分けない）
 */
type YearParts = {
  /**
   * 年の数
   */
  years: number;
} & MonthParts;

/**
 * 時・日・週から分けた結果
 */
type HourParts = {
  /**
   * 週の数（`largestUnit: 'week'` のとき）
   */
  weeks?: number;

  /**
   * 日の数（`largestUnit` が `'day'`・`'week'` のとき）
   */
  days?: number;

  /**
   * 時の数
   */
  hours: number;

  /**
   * 分の数（0〜59。`largestUnit: 'minute'` のときは 60 以上にもなる）
   */
  minutes: number;

  /**
   * 秒の数（0〜59。`largestUnit: 'second'` のときは 60 以上にもなる）
   */
  seconds: number;

  /**
   * ミリ秒の数（0〜999。`largestUnit: 'millisecond'` のときは 1000 以上にもなる）
   */
  milliseconds: number;
};
