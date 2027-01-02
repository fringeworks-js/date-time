import type { CalendarDate } from '../CalendarDate/types';

/**
 * 日付の範囲（両端を含む。`{ start: '2026-12-01', end: '2026-12-07' }`）
 *
 * 開始または終了のない範囲（「12/1 以降」「〜12/31」）は、`start`・`end` を `null` にして表す。
 * `start` は `end` より後にならない。
 * 外部から受け取った値は `DateRange.from` か `DateRange.isValid` で検証してから使う。
 */
export type DateRange = {
  /**
   * 開始日（含む）。開始のない範囲では `null`
   */
  start: CalendarDate | null;

  /**
   * 終了日（含む）。終了のない範囲では `null`
   */
  end: CalendarDate | null;
};

/**
 * 開始と終了のある日付の範囲
 *
 * `Year.getRange` などが返す。そのまま `DateRange` として渡すことができる。
 */
export type Bounded = {
  /**
   * 開始日（含む）
   */
  start: CalendarDate;

  /**
   * 終了日（含む）
   */
  end: CalendarDate;
};
