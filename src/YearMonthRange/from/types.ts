import type { Fields as YearMonthFields } from '../../YearMonth/from/types';

/**
 * 年月の範囲にできるオブジェクト
 * 端は `YearMonth.from` が受け付けるもの。`null`・`undefined`・省略は開いた端になる
 */
export type Fields = {
  /**
   * 始まりの年月
   */
  start?: string | YearMonthFields | null;

  /**
   * 終わりの年月
   */
  end?: string | YearMonthFields | null;
};
