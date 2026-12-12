import type { Brand } from '../_internal/_brand';

/**
 * 日付（`'2026-12-03'`）
 * タイムゾーンを持たない暦の上の1日で、年は 0001〜9999。
 * 値は素の文字列なので、`===` で比べられ、文字列のまま並べ替えられる。
 * 外から来た文字列は `CalendarDate.from` か `CalendarDate.isValid` で確かめてから使う
 */
export type CalendarDate = Brand<string, 'CalendarDate'>;
