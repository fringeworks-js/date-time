import type { Brand } from '../_internal/_brand';

/**
 * 瞬間（`'2026-12-03T11:30:00.000Z'`）
 * 世界で1つの時点。持つ形は `Date#toISOString()`・`JSON.stringify(date)` と同じで、
 * 常にミリ秒と `Z` まで揃える。年は 0001〜9999。
 * 値は素の文字列なので、`===` で比べられ、文字列のまま並べ替えられ、`new Date(value)` にそのまま戻せる
 */
export type Instant = Brand<string, 'Instant'>;
