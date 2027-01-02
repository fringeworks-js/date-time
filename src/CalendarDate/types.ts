import type { Brand } from '../_internal/_brand';

/**
 * 日付（`'2026-12-03'`）
 *
 * タイムゾーンを持たない暦の上の1日で、年は 0001〜9999。
 * 値は文字列なので、`===` で比較でき、文字列のまま並べ替えることができる。
 * 外部から受け取った文字列は `CalendarDate.from` か `CalendarDate.isValid` で検証してから使う。
 */
export type CalendarDate = Brand<string, 'CalendarDate'>;
