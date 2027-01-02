/**
 * 年や年月までしか分からない日付に変換できるオブジェクト
 *
 * Temporal の `PlainDate`・`PlainYearMonth`（ISO 暦）もそのまま渡すことができる。
 */
export type Fields = {
  /**
   * 年（0001〜9999）
   */
  year: number;

  /**
   * 月（1〜12）。省略すると、年だけの値になる
   */
  month?: number;

  /**
   * 日。省略すると、年月までの値になる（月を省略して日だけを指定することはできない）
   */
  day?: number;

  /**
   * 暦の名前（Temporal のオブジェクトが持つ）
   */
  calendarId?: string;
};
