import type { RoundingMode } from '../../types';
import type { YearMonthOptions } from '../types';

/**
 * `Duration.toParts` で指定できる最大の単位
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
 * `Duration.toParts` で指定できる最小の単位（`LargestUnit` と同じ）
 */
export type SmallestUnit = LargestUnit;

/**
 * `Duration.toParts` のオプション
 *
 * 単位を実行時に決めるときは、変数の型を `ToPartsOptions<LargestUnit>` のように、使う可能性のある単位で指定する（省略すると時・日・週）。
 */
export type ToPartsOptions<U extends LargestUnit = 'hour' | 'day' | 'week'> =
  YearMonthOptions & {
    /**
     * 最大の単位。これより大きい単位には繰り上げない
     *
     * デフォルトは `'hour'`（勤務時間の合計 `160:30` を日に分けない）。
     * `'minute'` なら、125分30秒は `{ minutes: 125, seconds: 30, milliseconds: 0 }` になる。
     */
    largestUnit?: U;

    /**
     * 最小の単位。この単位に丸めてから分け、これより小さい単位は 0 にする
     *
     * `largestUnit` より大きい単位と、`largestUnit` が `'year'`・`'month'` のときの `'week'` は指定できない。
     * デフォルトは `'millisecond'`（丸めない）。
     */
    smallestUnit?: SmallestUnit;

    /**
     * `smallestUnit` に丸めるときの丸め方。デフォルトは `'trunc'`（切り捨て）
     *
     * 年・月の四捨五入（`'halfExpand'`）は、前後の区切りの中間を境にする（31日の月なら16日から切り上げ）。
     */
    roundingMode?: RoundingMode;
  };

/**
 * 時間の長さを単位ごとに分けた結果
 *
 * `largestUnit` より大きい単位は含まない。負の値では、すべての単位が負の数（または 0）になる。
 * `U` は `largestUnit` の値。`'minute'` なら、分・秒・ミリ秒だけになる。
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
 * 最大の単位が月のときの結果（週には分けない）
 */
type MonthParts = {
  /**
   * 月数（`largestUnit: 'year'` のときは 0〜11。`monthOverflow: 'month'` なら 12 以上にもなる）
   */
  months: number;

  /**
   * 日数
   */
  days: number;
} & Pick<HourParts, 'hours' | 'minutes' | 'seconds' | 'milliseconds'>;

/**
 * 最大の単位が年のときの結果（週には分けない）
 */
type YearParts = {
  /**
   * 年数
   */
  years: number;
} & MonthParts;

/**
 * 最大の単位が週以下のときの結果
 */
type HourParts = {
  /**
   * 週数（`largestUnit: 'week'` のとき）
   */
  weeks?: number;

  /**
   * 日数（`largestUnit` が `'day'`・`'week'` のとき）
   */
  days?: number;

  /**
   * 時間
   */
  hours: number;

  /**
   * 分（0〜59。`largestUnit: 'minute'` のときは 60 以上にもなる）
   */
  minutes: number;

  /**
   * 秒（0〜59。`largestUnit: 'second'` のときは 60 以上にもなる）
   */
  seconds: number;

  /**
   * ミリ秒（0〜999。`largestUnit: 'millisecond'` のときは 1000 以上にもなる）
   */
  milliseconds: number;
};
