import type { Fields as CalendarDateFields } from '../../CalendarDate/from/types';

/**
 * 日付の範囲に変換できるオブジェクト
 *
 * `start`・`end` には、`CalendarDate.from` が受け付ける値を渡すことができる。`null`・`undefined`・省略は、開始または終了がないものとして扱う。
 */
export type Fields = {
  /**
   * 開始日
   */
  start?: string | CalendarDateFields | null;

  /**
   * 終了日
   */
  end?: string | CalendarDateFields | null;
};
