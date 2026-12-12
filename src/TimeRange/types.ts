import type { ExtendedTime } from '../ExtendedTime/types';
import type { Time } from '../Time/types';

/**
 * 時刻の範囲（終わりを含まない。`{ start: '09:00:00', end: '17:00:00' }`）
 * 終わりが始まり以前なら日をまたぐ（`'22:00:00'`〜`'02:00:00'` は22時〜翌2時）。始まりと終わりが同じなら24時間。
 * 開いた端はその日の始まり・終わりと読む（`{ start: '22:00:00', end: null }` は22時〜24時）。
 * 外から来た値は `TimeRange.from` か `TimeRange.isValid` で確かめてから使う
 */
export type TimeRange = {
  /**
   * 始まりの時刻（含む）。`null` なら0時
   */
  start: Time | null;

  /**
   * 終わりの時刻（含まない）。`null` なら24時
   */
  end: Time | null;
};

/**
 * 24時を超える時刻で表した時刻の範囲（`{ start: '18:00:00', end: '26:00:00' }`）
 * `TimeRange.toExtended` が返す。終わりは始まりより後になる
 */
export type Extended = {
  /**
   * 始まりの時刻（含む）
   */
  start: ExtendedTime;

  /**
   * 終わりの時刻（含まない）
   */
  end: ExtendedTime;
};
