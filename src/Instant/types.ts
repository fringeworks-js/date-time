import type { Brand } from '../_internal/_brand';

/**
 * タイムスタンプ（`'2026-12-03T11:30:00.000Z'`）
 *
 * 世界で共通の1つの時点を表す。形式は `Date#toISOString()`・`JSON.stringify(date)` と同じで、常にミリ秒と `Z` まで持つ。年は 0001〜9999。
 * 値は文字列なので、`===` で比較でき、文字列のまま並べ替えることができる。`new Date(value)` で `Date` に変換できる。
 */
export type Instant = Brand<string, 'Instant'>;
