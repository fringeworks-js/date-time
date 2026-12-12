import type { PartialDateYear } from '../_internal/_types';
import type { CalendarDate } from '../CalendarDate/types';
import type { YearMonth } from '../YearMonth/types';

/**
 * 精度が分からない日付（`'2026'`・`'2026-12'`・`'2026-12-03'`）
 * 値ごとに細かさが違う日付で、生年月日の一部が分からない、発売日が月までしか決まっていない、などに使う（FHIR の `date` と同じ形）。
 * 日付・年月の値は、変換せずにそのまま渡せる。精度が日付の値は `CalendarDate.isValid(p)` で型を絞れる。
 * 値は素の文字列なので、文字列のまま並べ替えられる（同じ所では精度の低い方が先）。
 * 外から来た文字列は `PartialDate.from` か `PartialDate.isValid` で確かめてから使う
 */
export type PartialDate = CalendarDate | YearMonth | PartialDateYear;
