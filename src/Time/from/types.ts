import type { ParseOptions } from '../../types';

/**
 * 時刻にできるオブジェクト
 * Temporal の `PlainTime`・`PlainDateTime` もそのまま渡せる（1秒より細かい値は切り捨てる）
 */
export type Fields = {
  /**
   * 時（0〜23）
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

/**
 * `Time.from` のオプション
 * 時刻は日を区切らないので、1日の区切り（`dayStartHour`）は受け取らない
 */
export type FromOptions = Omit<ParseOptions, 'dayStartHour'>;
