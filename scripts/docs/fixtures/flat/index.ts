/**
 * 文字の種類
 */
export type Kind = 'kana' | 'kanji';

/**
 * 繰り返す
 * @param text 文字列
 * @param count 回数
 * @returns 繰り返した文字列
 */
export function repeat(text: string, count = 2): string {
  return text.repeat(count);
}

/** 先頭を取得する */
export function first<T>(values: readonly T[]): T | undefined {
  return values[0];
}
