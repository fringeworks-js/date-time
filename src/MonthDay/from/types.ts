/**
 * 月日に変換できるオブジェクト
 *
 * `month` の代わりに `monthCode`（`'M12'`）を持つ Temporal の `PlainMonthDay` もそのまま渡すことができる。
 */
export type Fields = {
  /**
   * 月（1〜12）
   */
  month?: number;

  /**
   * 月のコード（`'M01'`〜`'M12'`。Temporal の `PlainMonthDay` が持つ）
   */
  monthCode?: string;

  /**
   * 日
   */
  day: number;

  /**
   * 暦の名前（Temporal のオブジェクトが持つ）
   */
  calendarId?: string;
};
