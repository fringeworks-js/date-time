/**
 * 精度が分からない日付にできるオブジェクト
 * Temporal の `PlainDate`・`PlainYearMonth`（ISO の暦）もそのまま渡せる
 */
export type Fields = {
  /**
   * 年（0001〜9999）
   */
  year: number;

  /**
   * 月（1〜12）。省くと年の精度になる
   */
  month?: number;

  /**
   * 日。省くと年月の精度になる（月を省いて日だけは書けない）
   */
  day?: number;

  /**
   * 暦の名前（Temporal のオブジェクトが持つ）
   */
  calendarId?: string;
};
