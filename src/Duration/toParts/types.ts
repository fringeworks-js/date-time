/**
 * `Duration.toParts` のオプション
 */
export type ToPartsOptions = {
  /**
   * いちばん大きい単位
   * デフォルトは `'hour'`（勤務時間の合計 `160:30` を日に分けない）
   */
  largestUnit?: 'hour' | 'day' | 'week';
};

/**
 * 長さを単位に分けた結果
 * `largestUnit` より大きい単位は持たない。負の長さでは、すべての部分が負の数（か 0）になる
 */
export type Parts = {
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
   * 分の数（0〜59）
   */
  minutes: number;

  /**
   * 秒の数（0〜59）
   */
  seconds: number;
};
