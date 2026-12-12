import { createInvalidValueError } from './_errors';

/**
 * ISO の暦の名前
 */
const ISO_CALENDAR = 'iso8601';

/**
 * `from` に渡されたオブジェクトから、数のプロパティを読む
 * Temporal のオブジェクト（プロパティは getter）もそのまま読める。
 * `calendarId` があって ISO の暦でないもの、数でないプロパティがあるものは `RangeError`
 * @param value 渡された値
 * @param keys 読むプロパティ
 * @param kind エラーのメッセージに出す値の種類の名前
 * @param expected エラーのメッセージに出す、期待する形の説明
 */
export function readFields<K extends string>(
  value: unknown,
  keys: readonly K[],
  kind: string,
  expected: string,
): Record<K, number> {
  if (typeof value !== 'object' || value === null) {
    throw createInvalidValueError(kind, value, `a string or ${expected}`);
  }
  const record = value as Record<string, unknown>;
  const { calendarId } = record;
  if (calendarId !== undefined && calendarId !== ISO_CALENDAR) {
    throw createInvalidValueError(
      kind,
      `calendarId: ${String(calendarId)}`,
      `the ISO 8601 calendar ('${ISO_CALENDAR}')`,
    );
  }
  const fields = {} as Record<K, number>;
  for (const key of keys) {
    const field = record[key];
    if (typeof field !== 'number') {
      throw createInvalidValueError(kind, value, expected);
    }
    fields[key] = field;
  }
  return fields;
}
