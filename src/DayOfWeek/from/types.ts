/**
 * 曜日にできるオブジェクト（その日の曜日を求める）
 * Temporal の `PlainDate`・`PlainDateTime`（ISO の暦）もそのまま渡せる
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
