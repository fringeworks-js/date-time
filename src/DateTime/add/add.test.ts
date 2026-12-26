import { SAMPLE_COUNT, createRandom, randomInt } from '../../../test/random';
import { randomPlainDateTime } from '../../../test/randomDateTime';
import type { DateTime } from '../types';
import add from './add';

const dateTime = (value: string) => value as DateTime;

describe('add', () => {
  it('時・分・秒を足すと日付に繰り上がる', () => {
    expect(add(dateTime('2026-12-31T23:30:00'), { minutes: 45 })).toBe(
      '2027-01-01T00:15:00',
    );
    expect(add(dateTime('2026-12-03T00:00:00'), { seconds: -1 })).toBe(
      '2026-12-02T23:59:59',
    );
  });

  it('年・月を先に足し、無い日は末日にする', () => {
    expect(add(dateTime('2026-01-31T12:00:00'), { months: 1, hours: 12 })).toBe(
      '2026-03-01T00:00:00',
    );
  });

  it('単位ごとに符号が違ってもよい', () => {
    expect(
      add(dateTime('2026-12-03T20:30:00'), { hours: 1, minutes: -90 }),
    ).toBe('2026-12-03T20:00:00');
  });

  it('ミリ秒を足し、結果の1秒に満たない分は切り捨てる', () => {
    expect(add(dateTime('2026-12-03T20:30:00'), { milliseconds: 5_400_000 })).toBe('2026-12-03T22:00:00');
    expect(add(dateTime('2026-12-03T20:30:00'), { milliseconds: 1999 })).toBe('2026-12-03T20:30:01');
    // 20:29:59.999 の秒までは 20:29:59
    expect(add(dateTime('2026-12-03T20:30:00'), { milliseconds: -1 })).toBe('2026-12-03T20:29:59');
    expect(() => add(dateTime('2026-12-03T20:30:00'), { milliseconds: 0.5 })).toThrow(
      RangeError,
    );
  });

  it('範囲を外れたら RangeError', () => {
    expect(() => add(dateTime('9999-12-31T23:59:59'), { seconds: 1 })).toThrow(
      'The resulting DateTime is out of range.',
    );
    expect(() => add(dateTime('0001-01-01T00:00:00'), { months: -1 })).toThrow(
      RangeError,
    );
    expect(() => add(dateTime('2026-12-03T20:30:00'), { hours: 0.5 })).toThrow(
      RangeError,
    );
  });

  it(`抜き取りの ${SAMPLE_COUNT} 組で Temporal の add と同じ`, () => {
    const random = createRandom(11);
    let mismatches = 0;
    for (let index = 0; index < SAMPLE_COUNT; index += 1) {
      const start = randomPlainDateTime(random);
      const sign = random() < 0.5 ? -1 : 1;
      const duration = {
        years: sign * randomInt(random, 0, 50),
        months: sign * randomInt(random, 0, 30),
        weeks: sign * randomInt(random, 0, 10),
        days: sign * randomInt(random, 0, 1000),
        hours: sign * randomInt(random, 0, 100),
        minutes: sign * randomInt(random, 0, 1000),
        seconds: sign * randomInt(random, 0, 100_000),
      };
      const expected = start.add(duration).toString();
      if (add(dateTime(start.toString()), duration) !== expected) {
        mismatches += 1;
      }
    }
    expect(mismatches).toBe(0);
  });
});
