/**
 * 曜日（ISO 8601 の `1`〜`7`。1 が月曜、7 が日曜）
 * 毎週繰り返す周期の値。`Date#getDay()` と違い、日曜は 7。
 * `CalendarDate.getDayOfWeek` などの戻り値がこの型になる
 */
export type DayOfWeek = 1 | 2 | 3 | 4 | 5 | 6 | 7;
