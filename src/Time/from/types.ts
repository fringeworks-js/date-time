import type { ParseOptions } from '../../types';

/**
 * 時刻に変換できるオブジェクト
 *
 * Temporal の `PlainTime`・`PlainDateTime` もそのまま渡すことができる（1秒未満は切り捨てる）。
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
 *
 * 日付には変換しないので、日付が変わる時刻（`dayStartHour`）は指定できない。
 */
export type FromOptions = Omit<ParseOptions, 'dayStartHour'>;
