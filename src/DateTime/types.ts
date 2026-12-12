import type { Brand } from '../_internal/_brand';

/**
 * 日時（`'2026-12-03T20:30:00'`）
 * タイムゾーンを持たない壁時計の日時（Temporal の `PlainDateTime` に当たる）で、常に秒まで持つ。年は 0001〜9999。
 * 値は素の文字列なので、`===` で比べられ、文字列のまま並べ替えられる。
 * 外から来た文字列は `DateTime.from` か `DateTime.isValid` で確かめてから使う
 */
export type DateTime = Brand<string, 'DateTime'>;
