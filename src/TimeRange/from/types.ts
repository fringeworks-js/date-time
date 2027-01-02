import type { Fields as TimeFields } from '../../Time/from/types';

/**
 * 時刻の範囲に変換できるオブジェクト
 *
 * `start`・`end` には、`Time.from` が受け付ける値と、24時を超える時刻の文字列（`'26:00'`）を渡すことができる。`null`・`undefined`・省略は、開始または終了がないものとして扱う。
 */
export type Fields = {
  /**
   * 開始時刻
   */
  start?: string | TimeFields | null;

  /**
   * 終了時刻
   */
  end?: string | TimeFields | null;
};
