import type { DateTime } from '../DateTime/types';

/**
 * 日時の範囲（終わりを含まない。`{ start: '2026-12-03T20:00:00', end: '2026-12-04T06:00:00' }`）
 * 開いた範囲は、`start`・`end` を `null` にして表す。`start` は `end` より後にならない（同じなら長さ0）。
 * 外から来た値は `DateTimeRange.from` か `DateTimeRange.isValid` で確かめてから使う
 */
export type DateTimeRange = {
  /**
   * 始まりの日時（含む）。`null` なら始まりが無い
   */
  start: DateTime | null;

  /**
   * 終わりの日時（含まない）。`null` なら終わりが無い
   */
  end: DateTime | null;
};

/**
 * 両端がある日時の範囲
 * `DateRange.toDateTimeRange` などが返す。そのまま `DateTimeRange` として渡せる
 */
export type Bounded = {
  /**
   * 始まりの日時（含む）
   */
  start: DateTime;

  /**
   * 終わりの日時（含まない）
   */
  end: DateTime;
};
