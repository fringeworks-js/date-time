import type { ParseOptions } from '../../types';

/**
 * 日時にできるオブジェクト
 * Temporal の `PlainDateTime`（ISO の暦）もそのまま渡せる（1秒より細かい値は切り捨てる）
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
 * 日時はそのまま日時にするので、1日の区切り（`dayStartHour`）は受け取らない
 */
export type FromOptions = Omit<ParseOptions, 'dayStartHour'>;
