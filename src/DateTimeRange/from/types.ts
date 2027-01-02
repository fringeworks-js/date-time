import type { Fields as DateTimeFields } from '../../DateTime/from/types';

/**
 * 日時の範囲に変換できるオブジェクト
 *
 * `start`・`end` には、`DateTime.from` が受け付ける値を渡すことができる。`null`・`undefined`・省略は、開始または終了がないものとして扱う。
 */
export type Fields = {
  /**
   * 開始日時
   */
  start?: string | DateTimeFields | null;

  /**
   * 終了日時
   */
  end?: string | DateTimeFields | null;
};
