/**
 * 数を、決まった桁数の文字列にする（足りない桁は 0 で埋める）
 * @param value 数（0 以上の整数）
 * @param length 桁数
 */
export function pad(value: number, length = 2): string {
  return String(value).padStart(length, '0');
}

/**
 * 年・月・日を `'YYYY-MM-DD'` にする
 */
export function formatDate(year: number, month: number, day: number): string {
  return `${pad(year, 4)}-${pad(month)}-${pad(day)}`;
}

/**
 * 年・月を `'YYYY-MM'` にする
 */
export function formatYearMonth(year: number, month: number): string {
  return `${pad(year, 4)}-${pad(month)}`;
}
