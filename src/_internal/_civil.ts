/**
 * 扱う年の下限
 */
export const MIN_YEAR = 1;

/**
 * 扱う年の上限
 */
export const MAX_YEAR = 9999;

/**
 * 年・月・日
 */
export type DateParts = {
  year: number;
  month: number;
  day: number;
};

/**
 * うるう年か
 * @param year 年
 */
export function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

/**
 * 月の日数
 * @param year 年
 * @param month 月（1〜12）
 */
export function getDaysInMonth(year: number, month: number): number {
  if (month === 2) {
    return isLeapYear(year) ? 29 : 28;
  }
  return month === 4 || month === 6 || month === 9 || month === 11 ? 30 : 31;
}

/**
 * 1970-01-01 からの通し日数にする（Howard Hinnant の days_from_civil）
 * @param year 年
 * @param month 月（1〜12）
 * @param day 日
 */
export function toDayNumber(year: number, month: number, day: number): number {
  const y = month <= 2 ? year - 1 : year;
  const era = Math.floor(y / 400);
  const yearOfEra = y - era * 400;
  const dayOfYear =
    Math.floor((153 * (month + (month > 2 ? -3 : 9)) + 2) / 5) + day - 1;
  const dayOfEra =
    yearOfEra * 365 +
    Math.floor(yearOfEra / 4) -
    Math.floor(yearOfEra / 100) +
    dayOfYear;
  return era * 146097 + dayOfEra - 719468;
}

/**
 * 1970-01-01 からの通し日数を年・月・日にする（Howard Hinnant の civil_from_days）
 * @param dayNumber 通し日数
 */
export function fromDayNumber(dayNumber: number): DateParts {
  const z = dayNumber + 719468;
  const era = Math.floor(z / 146097);
  const dayOfEra = z - era * 146097;
  const yearOfEra = Math.floor(
    (dayOfEra -
      Math.floor(dayOfEra / 1460) +
      Math.floor(dayOfEra / 36524) -
      Math.floor(dayOfEra / 146096)) /
      365,
  );
  const dayOfYear =
    dayOfEra -
    (365 * yearOfEra + Math.floor(yearOfEra / 4) - Math.floor(yearOfEra / 100));
  const mp = Math.floor((5 * dayOfYear + 2) / 153);
  const day = dayOfYear - Math.floor((153 * mp + 2) / 5) + 1;
  const month = mp < 10 ? mp + 3 : mp - 9;
  const year = yearOfEra + era * 400 + (month <= 2 ? 1 : 0);
  return { year, month, day };
}

/**
 * 通し日数の曜日（ISO 8601。1 が月曜、7 が日曜）
 * @param dayNumber 通し日数
 */
export function getDayOfWeek(dayNumber: number): number {
  // 1970-01-01 は木曜（4）
  return ((((dayNumber + 3) % 7) + 7) % 7) + 1;
}

/**
 * 年・月・日が実在する日付か（年は 0001〜9999）
 */
export function isValidDateParts(
  year: number,
  month: number,
  day: number,
): boolean {
  return (
    Number.isInteger(year) &&
    Number.isInteger(month) &&
    Number.isInteger(day) &&
    year >= MIN_YEAR &&
    year <= MAX_YEAR &&
    month >= 1 &&
    month <= 12 &&
    day >= 1 &&
    day <= getDaysInMonth(year, month)
  );
}
