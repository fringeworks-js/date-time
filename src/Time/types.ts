import type { Brand } from '../_internal/_brand';

/**
 * 時刻（`'20:30:00'`）
 *
 * 日付とタイムゾーンを持たない時刻で（Temporal の `PlainTime` に相当）、常に秒まで持つ。00:00:00〜23:59:59。
 * 値は文字列なので、`===` で比較でき、文字列のまま並べ替えることができる。
 * 24時を超える時刻（`'25:30:00'`）は `ExtendedTime` で扱う。
 * 外部から受け取った文字列は `Time.from` か `Time.isValid` で検証してから使う。
 */
export type Time = Brand<string, 'Time'>;
