import type { PartialDateYear } from '../_internal/_types';
import type { CalendarDate } from '../CalendarDate/types';
import type { YearMonth } from '../YearMonth/types';

/**
 * 年や年月までしか分からない日付（`'2026'`・`'2026-12'`・`'2026-12-03'`）
 *
 * 生年月日の一部が分からない場合や、発売日が月までしか決まっていない場合などに使う（FHIR の `date` と同じ形式）。
 * 日付・年月の値は、変換せずにそのまま渡すことができる。日まで分かっている値は `CalendarDate.isValid(p)` で型を絞り込むことができる。
 * 値は文字列なので、文字列のまま並べ替えることができる（`'2026'` は `'2026-12'` より前になる）。
 * 外部から受け取った文字列は `PartialDate.from` か `PartialDate.isValid` で検証してから使う。
 */
export type PartialDate = CalendarDate | YearMonth | PartialDateYear;
