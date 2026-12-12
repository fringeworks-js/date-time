import type { Fields as CalendarDateFields } from '../../CalendarDate/from/types';

/**
 * 日付の範囲にできるオブジェクト
 * 端は `CalendarDate.from` が受け付けるもの。`null`・`undefined`・省略は開いた端になる
 */
export type Fields = {
  /**
   * 始まりの日
   */
  start?: string | CalendarDateFields | null;

  /**
   * 終わりの日
   */
  end?: string | CalendarDateFields | null;
};
