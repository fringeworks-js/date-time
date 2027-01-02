import type { ExtendedTime } from '../ExtendedTime/types';
import type { Time } from '../Time/types';

/**
 * 時刻の範囲（終了を含まない。`{ start: '09:00:00', end: '17:00:00' }`）
 *
 * 終了が開始以前なら、日付をまたぐ（`'22:00:00'`〜`'02:00:00'` は22時〜翌2時）。開始と終了が同じなら24時間。
 * `null` は、開始なら0時、終了なら24時として扱う（`{ start: '22:00:00', end: null }` は22時〜24時）。
 * 外部から受け取った値は `TimeRange.from` か `TimeRange.isValid` で検証してから使う。
 */
export type TimeRange = {
  /**
   * 開始時刻（含む）。`null` なら0時
   */
  start: Time | null;

  /**
   * 終了時刻（含まない）。`null` なら24時
   */
  end: Time | null;
};

/**
 * 24時を超える時刻で表した時刻の範囲（`{ start: '18:00:00', end: '26:00:00' }`）
 *
 * `TimeRange.toExtended` が返す。終了は開始より後になる。
 */
export type Extended = {
  /**
   * 開始時刻（含む）
   */
  start: ExtendedTime;

  /**
   * 終了時刻（含まない）
   */
  end: ExtendedTime;
};
