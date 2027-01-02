import type { Brand } from '../_internal/_brand';

/**
 * 年月（`'2026-12'`）
 *
 * HTML の `month` の入力欄・Temporal の `PlainYearMonth` と同じ形式で、年は 0001〜9999。
 * `closingDay` を受け取る関数では、締め日を基準にした月として扱うことができる（20日締めの12月分は、11月21日〜12月20日）。
 * 値は文字列なので、`===` で比較でき、文字列のまま並べ替えることができる。
 * 外部から受け取った文字列は `YearMonth.from` か `YearMonth.isValid` で検証してから使う。
 */
export type YearMonth = Brand<string, 'YearMonth'>;
