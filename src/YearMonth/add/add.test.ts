import { Temporal } from 'temporal-polyfill';
import { SAMPLE_COUNT, createRandom, randomInt } from '../../../test/random';
import type { YearMonth } from '../types';
import add from './add';

const yearMonth = (value: string) => value as YearMonth;

describe('add', () => {
  it('年・月を足し引きする', () => {
    expect(add(yearMonth('2026-12'), { months: 1 })).toBe('2027-01');
    expect(add(yearMonth('2026-01'), { months: -1 })).toBe('2025-12');
    expect(add(yearMonth('2026-12'), { years: 1, months: -13 })).toBe(
      '2026-11',
    );
    expect(add(yearMonth('2026-12'), {})).toBe('2026-12');
  });

  it(`抜き取りの ${SAMPLE_COUNT} 組で Temporal の add と同じ`, () => {
    const random = createRandom(4);
    let mismatches = 0;
    for (let index = 0; index < SAMPLE_COUNT; index += 1) {
      const start = Temporal.PlainYearMonth.from({
        year: randomInt(random, 1600, 2400),
        month: randomInt(random, 1, 12),
      });
      const sign = random() < 0.5 ? -1 : 1;
      const duration = {
        years: sign * randomInt(random, 0, 50),
        months: sign * randomInt(random, 0, 300),
      };
      if (
        add(yearMonth(start.toString()), duration) !==
        start.add(duration).toString()
      ) {
        mismatches += 1;
      }
    }
    expect(mismatches).toBe(0);
  });

  it('0001〜9999 年を外れる場合と、整数でない長さは RangeError', () => {
    expect(() => add(yearMonth('9999-12'), { months: 1 })).toThrow(
      'The resulting YearMonth is out of range.',
    );
    expect(() => add(yearMonth('0001-01'), { months: -1 })).toThrow(RangeError);
    expect(() => add(yearMonth('2026-12'), { months: 0.5 })).toThrow(
      'Invalid months: 0.5. Expected an integer.',
    );
  });
});
