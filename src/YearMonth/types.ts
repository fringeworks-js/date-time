import type { Brand } from '../_internal/_brand';

/**
 * 年月（`'2026-12'`）
 * HTML の `month` の入力欄・Temporal の `PlainYearMonth` と同じ形で、年は 0001〜9999。
 * 値は素の文字列なので、`===` で比べられ、文字列のまま並べ替えられる。
 * 外から来た文字列は `YearMonth.from` か `YearMonth.isValid` で確かめてから使う
 */
export type YearMonth = Brand<string, 'YearMonth'>;
