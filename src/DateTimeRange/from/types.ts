import type { Fields as DateTimeFields } from '../../DateTime/from/types';

/**
 * 日時の範囲にできるオブジェクト
 * 端は `DateTime.from` が受け付けるもの。`null`・`undefined`・省略は開いた端になる
 */
export type Fields = {
  /**
   * 始まりの日時
   */
  start?: string | DateTimeFields | null;

  /**
   * 終わりの日時
   */
  end?: string | DateTimeFields | null;
};
