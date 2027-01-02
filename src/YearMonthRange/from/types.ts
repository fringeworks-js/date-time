import type { Fields as YearMonthFields } from '../../YearMonth/from/types';

/**
 * 年月の範囲に変換できるオブジェクト
 *
 * `start`・`end` には、`YearMonth.from` が受け付ける値を渡すことができる。`null`・`undefined`・省略は、開始または終了がないものとして扱う。
 */
export type Fields = {
  /**
   * 開始の年月
   */
  start?: string | YearMonthFields | null;

  /**
   * 終了の年月
   */
  end?: string | YearMonthFields | null;
};
