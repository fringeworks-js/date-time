/**
 * 日付にできるオブジェクト
 * Temporal の `PlainDate`（ISO の暦）もそのまま渡せる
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
   * `'iso8601'` 以外の暦は受け付けない
   */
  calendarId?: string;
};
