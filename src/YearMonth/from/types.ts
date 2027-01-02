/**
 * 年月に変換できるオブジェクト
 *
 * Temporal の `PlainYearMonth`（ISO 暦）もそのまま渡すことができる。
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
   * 暦の名前（Temporal のオブジェクトが持つ）
   *
   * `'iso8601'` 以外の暦は受け付けない。
   */
  calendarId?: string;
};
