import { Temporal } from 'temporal-polyfill';
import { randomInt, randomPlainDate } from './random';

/**
 * 範囲の中の日時を、Temporal の `PlainDateTime` で返す（秒まで）
 */
export function randomPlainDateTime(
  random: () => number,
  minYear?: number,
  maxYear?: number,
): Temporal.PlainDateTime {
  return randomPlainDate(random, minYear, maxYear).toPlainDateTime({
    hour: randomInt(random, 0, 23),
    minute: randomInt(random, 0, 59),
    second: randomInt(random, 0, 59),
  });
}
