import { Temporal } from 'temporal-polyfill';

/**
 * 種を固定した乱数（mulberry32）
 * 抜き取りのテストを、毎回同じ値で動かすために使う
 * @param seed 種
 * @returns 0 以上 1 未満の数を返す関数
 */
export function createRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * 範囲の中の整数を返す（両端を含む）
 */
export function randomInt(random: () => number, min: number, max: number) {
  return min + Math.floor(random() * (max - min + 1));
}

/**
 * Temporal と比べるテストの年の範囲
 */
export const TEST_MIN_YEAR = 1600;
export const TEST_MAX_YEAR = 2400;

/**
 * 抜き取りのテストの数
 */
export const SAMPLE_COUNT = 10000;

/**
 * 範囲の中の日付を、Temporal の `PlainDate` で返す
 */
export function randomPlainDate(
  random: () => number,
  minYear = TEST_MIN_YEAR,
  maxYear = TEST_MAX_YEAR,
): Temporal.PlainDate {
  const year = randomInt(random, minYear, maxYear);
  const month = randomInt(random, 1, 12);
  const daysInMonth = Temporal.PlainYearMonth.from({ year, month }).daysInMonth;
  return Temporal.PlainDate.from({
    year,
    month,
    day: randomInt(random, 1, daysInMonth),
  });
}
