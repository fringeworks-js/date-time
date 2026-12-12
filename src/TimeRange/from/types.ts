import type { Fields as TimeFields } from '../../Time/from/types';

/**
 * 時刻の範囲にできるオブジェクト
 * 端は `Time.from` が受け付けるものと、24時を超える時刻の文字列（`'26:00'`）。`null`・`undefined`・省略は開いた端になる
 */
export type Fields = {
  /**
   * 始まりの時刻
   */
  start?: string | TimeFields | null;

  /**
   * 終わりの時刻
   */
  end?: string | TimeFields | null;
};
