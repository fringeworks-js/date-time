/**
 * `Duration.toParts` で選べる、いちばん大きい単位
 */
export type LargestUnit =
  'millisecond' | 'second' | 'minute' | 'hour' | 'day' | 'week';

/**
 * `Duration.toParts` のオプション
 * 単位を実行時に選ぶ変数の型には、`ToPartsOptions<LargestUnit>` のように選びうる単位を渡す（省略すると時・日・週）
 */
export type ToPartsOptions<U extends LargestUnit = 'hour' | 'day' | 'week'> = {
  /**
   * いちばん大きい単位。これより大きい単位には繰り上げない
   * デフォルトは `'hour'`（勤務時間の合計 `160:30` を日に分けない）。
   * `'minute'` なら、125分30秒を `{ minutes: 125, seconds: 30, milliseconds: 0 }` のまま返す
   */
  largestUnit?: U;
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
        : HourParts;

/**
 * 時以上の単位から分けた結果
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
