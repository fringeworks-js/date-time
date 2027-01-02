import type { Brand } from '../_internal/_brand';

/**
 * 日時（`'2026-12-03T20:30:00'`）
 *
 * タイムゾーンを持たない日時で（Temporal の `PlainDateTime` に相当）、常に秒まで持つ。年は 0001〜9999。
 * 値は文字列なので、`===` で比較でき、文字列のまま並べ替えることができる。
 * 外部から受け取った文字列は `DateTime.from` か `DateTime.isValid` で検証してから使う。
 */
export type DateTime = Brand<string, 'DateTime'>;
