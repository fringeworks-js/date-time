import type { DateTime } from '../DateTime/types';

/**
 * 日時の範囲（終了を含まない。`{ start: '2026-12-03T20:00:00', end: '2026-12-04T06:00:00' }`）
 *
 * 開始または終了のない範囲は、`start`・`end` を `null` にして表す。`start` は `end` より後にならない（同じなら長さ0の範囲）。
 * 外部から受け取った値は `DateTimeRange.from` か `DateTimeRange.isValid` で検証してから使う。
 */
export type DateTimeRange = {
  /**
   * 開始日時（含む）。開始のない範囲では `null`
   */
  start: DateTime | null;

  /**
   * 終了日時（含まない）。終了のない範囲では `null`
   */
  end: DateTime | null;
};

/**
 * 開始と終了のある日時の範囲
 *
 * `DateRange.toDateTimeRange` などが返す。そのまま `DateTimeRange` として渡すことができる。
 */
export type Bounded = {
  /**
   * 開始日時（含む）
   */
  start: DateTime;

  /**
   * 終了日時（含まない）
   */
  end: DateTime;
};
