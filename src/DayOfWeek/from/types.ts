/**
 * 曜日に変換できるオブジェクト（その日付の曜日になる）
 *
 * Temporal の `PlainDate`・`PlainDateTime`（ISO 暦）もそのまま渡すことができる。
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
   * 暦の名前（Temporal のオブジェクトが持つ）
   */
  calendarId?: string;
};
