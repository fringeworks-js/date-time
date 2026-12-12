import type { CalendarDate } from '../CalendarDate/types';

/**
 * 日付の範囲（両端を含む。`{ start: '2026-12-01', end: '2026-12-07' }`）
 * 開いた範囲（「12/1 以降」「〜12/31」）は、`start`・`end` を `null` にして表す。
 * `start` は `end` より後にならない。
 * 外から来た値は `DateRange.from` か `DateRange.isValid` で確かめてから使う
 */
export type DateRange = {
  /**
   * 始まりの日（含む）。`null` なら始まりが無い
   */
  start: CalendarDate | null;

  /**
   * 終わりの日（含む）。`null` なら終わりが無い
   */
  end: CalendarDate | null;
};

/**
 * 両端がある日付の範囲
 * `Year.getRange` などが返す。そのまま `DateRange` として渡せる
 */
export type Bounded = {
  /**
   * 始まりの日（含む）
   */
  start: CalendarDate;

  /**
   * 終わりの日（含む）
   */
  end: CalendarDate;
};
