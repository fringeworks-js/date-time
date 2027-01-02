import type { ParseOptions } from '../../types';

/**
 * 日時に変換できるオブジェクト
 *
 * Temporal の `PlainDateTime`（ISO 暦）もそのまま渡すことができる（1秒未満は切り捨てる）。
 */
export type Fields = {
  /**
   * 年（0001〜9999）
   */
  year: number;

  /**
   * 月（1〜12）
   */
  month: number;

  /**
   * 日
   */
  day: number;

  /**
   * 時（0〜23）。省略すると 0
   */
  hour?: number;

  /**
   * 分（0〜59）。省略すると 0
   */
  minute?: number;

  /**
   * 秒（0〜59）。省略すると 0
   */
  second?: number;

  /**
   * 暦の名前（Temporal のオブジェクトが持つ）
   */
  calendarId?: string;
};

/**
 * `DateTime.from` のオプション
 *
 * 日付には変換しないので、日付が変わる時刻（`dayStartHour`）は指定できない。
 */
export type FromOptions = Omit<ParseOptions, 'dayStartHour'>;
