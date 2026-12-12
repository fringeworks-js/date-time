/**
 * エラーのメッセージに入れる値の最大の長さ
 */
const MAX_LENGTH = 60;

/**
 * エラーのメッセージに入れるための、値の表し方
 * 文字列は `"..."` で囲み、長いものは切り詰める
 * @param value 値
 */
export function describeValue(value: unknown): string {
  let text: string;
  if (typeof value === 'string') {
    text = JSON.stringify(value);
  } else if (value instanceof Date) {
    text = Number.isNaN(value.getTime()) ? 'Invalid Date' : value.toISOString();
  } else if (typeof value === 'object' && value !== null) {
    try {
      text = JSON.stringify(value) ?? String(value);
    } catch {
      text = String(value);
    }
  } else {
    text = String(value);
  }
  return text.length > MAX_LENGTH ? `${text.slice(0, MAX_LENGTH)}...` : text;
}

/**
 * 値の形が違うときのエラー
 * @param kind 値の種類の名前（`CalendarDate` など）
 * @param value 渡された値
 * @param expected 期待する形の説明
 */
export function createInvalidValueError(
  kind: string,
  value: unknown,
  expected: string,
): RangeError {
  return new RangeError(
    `Invalid ${kind}: ${describeValue(value)}. Expected ${expected}.`,
  );
}

/**
 * 計算の結果が扱える範囲（0001〜9999 年）を外れたときのエラー
 * @param kind 値の種類の名前（`CalendarDate` など）
 */
export function createOutOfRangeError(kind: string): RangeError {
  return new RangeError(
    `The resulting ${kind} is out of range. Years must be between 0001 and 9999.`,
  );
}

/**
 * オプションの値が違うときのエラー
 * @param name オプションの名前
 * @param value 渡された値
 * @param expected 期待する値の説明
 */
export function createInvalidOptionError(
  name: string,
  value: unknown,
  expected: string,
): RangeError {
  return new RangeError(
    `Invalid ${name}: ${describeValue(value)}. Expected ${expected}.`,
  );
}
