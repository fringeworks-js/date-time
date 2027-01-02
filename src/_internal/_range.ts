import { createInvalidValueError } from './_errors';

/**
 * 値の種類の名前（エラーのメッセージに使う）
 */
export const DATE_RANGE = 'DateRange';
export const YEAR_MONTH_RANGE = 'YearMonthRange';
export const TIME_RANGE = 'TimeRange';
export const DATE_TIME_RANGE = 'DateTimeRange';

/**
 * 端が文字列の範囲（日付・年月・日時は、文字列のまま前後を比べられる）
 */
export type StringRange = {
  start: string | null;
  end: string | null;
};

/**
 * ISO 8601 の範囲の文字列（`'2026-12-01/2026-12-07'`）を、始まりと終わりの文字列に分ける
 * 開いた端は `..`（ISO 8601-2）で、`null` にする。形が違えば `undefined`
 * @param value 文字列
 */
export function splitIsoInterval(
  value: string,
): [string | null, string | null] | undefined {
  const parts = value.split('/');
  if (parts.length !== 2) {
    return undefined;
  }
  const [start = '', end = ''] = parts;
  if (start === '' || end === '') {
    return undefined;
  }
  return [start === '..' ? null : start, end === '..' ? null : end];
}

/**
 * 始まりと終わりを ISO 8601 の範囲の文字列にする（開いた端は `..`）
 */
export function formatIsoInterval(range: StringRange): string {
  return `${range.start ?? '..'}/${range.end ?? '..'}`;
}

/**
 * `from` に渡された値から、始まりと終わりを取り出す
 * 文字列（`allowString` のとき）は ISO 8601 の範囲、オブジェクトは `{ start, end }`（`undefined`・省略は `null`）
 * @param value 渡された値
 * @param kind 値の種類の名前
 * @param expected 期待する形の説明
 * @param allowString 文字列を受け付けるか
 */
export function readRangeInput(
  value: unknown,
  kind: string,
  expected: string,
  allowString: boolean,
): { start: unknown; end: unknown } {
  if (allowString && typeof value === 'string') {
    const parts = splitIsoInterval(value);
    if (!parts) {
      throw createInvalidValueError(kind, value, expected);
    }
    return { start: parts[0], end: parts[1] };
  }
  if (typeof value !== 'object' || value === null) {
    throw createInvalidValueError(kind, value, expected);
  }
  const record = value as Record<string, unknown>;
  return { start: record.start ?? null, end: record.end ?? null };
}

/**
 * 始まりが終わりより後なら `RangeError`
 * @param range 確かめた端の範囲
 * @param kind 値の種類の名前
 * @param value 渡された値（エラーのメッセージに使う）
 * @param excludeEnd 終わりを除くか。除くと何も残らないので、始まりと終わりが同じときも `RangeError` にする
 */
export function assertRangeOrder(
  range: StringRange,
  kind: string,
  value: unknown,
  excludeEnd = false,
): void {
  if (range.start === null || range.end === null) {
    return;
  }
  if (excludeEnd && range.start >= range.end) {
    throw createInvalidValueError(
      kind,
      value,
      'start to be before end (excludeEnd is set)',
    );
  }
  if (range.start > range.end) {
    throw createInvalidValueError(kind, value, 'start to be on or before end');
  }
}

/**
 * 値が `{ start, end }` の形で、どちらも条件に合う値か `null` か
 * @param value 値
 * @param isItem 端の値の判定
 * @param ordered `start <= end` を求めるか
 */
export function isRangeOf(
  value: unknown,
  isItem: (item: unknown) => boolean,
  ordered: boolean,
): boolean {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  const { start, end } = value as Record<string, unknown>;
  if (!(start === null || isItem(start)) || !(end === null || isItem(end))) {
    return false;
  }
  return (
    !ordered ||
    start === null ||
    end === null ||
    (start as string) <= (end as string)
  );
}

/**
 * 両端がある範囲かを確かめる（開いた範囲では使えない関数で使う）
 * @param range 範囲
 * @param kind 値の種類の名前
 */
export function assertBounded<T extends StringRange>(
  range: T,
  kind: string,
): asserts range is T & { start: string; end: string } {
  if (range.start === null || range.end === null) {
    throw createInvalidValueError(
      kind,
      range,
      'a range with both start and end (open ranges are not supported here)',
    );
  }
}

/**
 * 2つの始まりのうち遅い方（`null` は無限に前）
 */
export function laterStart(a: string | null, b: string | null): string | null {
  if (a === null) {
    return b;
  }
  if (b === null) {
    return a;
  }
  return a > b ? a : b;
}

/**
 * 2つの終わりのうち早い方（`null` は無限に後）
 */
export function earlierEnd(a: string | null, b: string | null): string | null {
  if (a === null) {
    return b;
  }
  if (b === null) {
    return a;
  }
  return a < b ? a : b;
}

/**
 * 両端を含む2つの範囲の重なり。重ならなければ `undefined`
 */
export function intersectInclusive(
  a: StringRange,
  b: StringRange,
): StringRange | undefined {
  const start = laterStart(a.start, b.start);
  const end = earlierEnd(a.end, b.end);
  if (start !== null && end !== null && start > end) {
    return undefined;
  }
  return { start, end };
}

/**
 * 終わりを含まない2つの範囲の重なり（長さのあるもの）。重ならなければ `undefined`
 */
export function intersectExclusive(
  a: StringRange,
  b: StringRange,
): StringRange | undefined {
  // 長さ0の範囲は何とも重ならない
  if (
    (a.start !== null && a.start === a.end) ||
    (b.start !== null && b.start === b.end)
  ) {
    return undefined;
  }
  const start = laterStart(a.start, b.start);
  const end = earlierEnd(a.end, b.end);
  if (start !== null && end !== null && start >= end) {
    return undefined;
  }
  return { start, end };
}

/**
 * 端が文字列か `null` の2つの値の前後（`null` を `nullFirst` なら最も前、そうでなければ最も後とする）
 */
function _compareEnd(
  a: string | null,
  b: string | null,
  nullFirst: boolean,
): number {
  if (a === b) {
    return 0;
  }
  if (a === null) {
    return nullFirst ? -1 : 1;
  }
  if (b === null) {
    return nullFirst ? 1 : -1;
  }
  return a < b ? -1 : 1;
}

/**
 * 2つの範囲の前後（始まり、次に終わりの順。`null` の始まりは最も前、`null` の終わりは最も後）
 */
export function compareRanges(a: StringRange, b: StringRange): -1 | 0 | 1 {
  return (_compareEnd(a.start, b.start, true) ||
    _compareEnd(a.end, b.end, false)) as -1 | 0 | 1;
}

/**
 * 2つの範囲が等しいか
 */
export function equalsRanges(a: StringRange, b: StringRange): boolean {
  return a.start === b.start && a.end === b.end;
}

/**
 * `iterate` の刻みを秒にする（0 以下や、秒の整数にならない長さは `RangeError`）
 * @param step 刻み。`milliseconds` はいつも受け付ける（`Duration` を渡せるように）
 * @param keys そのほかに受け付ける単位と、その秒の数
 */
export function toStepSeconds(
  step: Record<string, number | undefined>,
  keys: Readonly<Record<string, number>>,
): number {
  if (typeof step !== 'object' || step === null) {
    throw createInvalidValueError(
      'step',
      step,
      `an object such as { minutes: 30 }`,
    );
  }
  let seconds = 0;
  for (const [key, unit] of Object.entries(keys)) {
    const value = step[key];
    if (value !== undefined) {
      if (!Number.isSafeInteger(value)) {
        throw createInvalidValueError(key, value, 'an integer');
      }
      seconds += value * unit;
    }
  }
  const { milliseconds } = step;
  if (milliseconds !== undefined) {
    // ほかの単位は秒の整数なので、合計が秒の整数になるかはミリ秒だけで決まる
    if (!Number.isSafeInteger(milliseconds) || milliseconds % 1000 !== 0) {
      throw createInvalidValueError(
        'milliseconds',
        milliseconds,
        'a multiple of 1000 (steps are in whole seconds)',
      );
    }
    seconds += milliseconds / 1000;
  }
  if (seconds <= 0) {
    throw createInvalidValueError('step', step, 'a positive length');
  }
  return seconds;
}
