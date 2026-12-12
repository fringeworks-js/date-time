import type { Brand } from '../_internal/_brand';

/**
 * 時刻（`'20:30:00'`）
 * 日付を持たない壁時計の時刻（Temporal の `PlainTime` に当たる）で、常に秒まで持つ。00:00:00〜23:59:59。
 * 値は素の文字列なので、`===` で比べられ、文字列のまま並べ替えられる。
 * 24時を超える時刻（`'25:30:00'`）は `ExtendedTime` で扱う。
 * 外から来た文字列は `Time.from` か `Time.isValid` で確かめてから使う
 */
export type Time = Brand<string, 'Time'>;
