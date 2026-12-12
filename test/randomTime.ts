import { Temporal } from 'temporal-polyfill';
import { randomInt } from './random';

/**
 * 時刻を、Temporal の `PlainTime` で返す（秒まで）
 */
export function randomPlainTime(random: () => number): Temporal.PlainTime {
  return Temporal.PlainTime.from({
    hour: randomInt(random, 0, 23),
    minute: randomInt(random, 0, 59),
    second: randomInt(random, 0, 59),
  });
}
