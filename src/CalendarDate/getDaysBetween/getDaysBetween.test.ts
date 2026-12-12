import {
  SAMPLE_COUNT,
  createRandom,
  randomPlainDate,
} from '../../../test/random';
import type { CalendarDate } from '../types';
import getDaysBetween from './getDaysBetween';

const date = (value: string) => value as CalendarDate;

describe('getDaysBetween', () => {
  it('日数の差（end - start）を返す', () => {
    expect(getDaysBetween(date('2026-12-03'), date('2026-12-10'))).toBe(7);
    expect(getDaysBetween(date('2026-12-10'), date('2026-12-03'))).toBe(-7);
    expect(getDaysBetween(date('2026-12-03'), date('2026-12-03'))).toBe(0);
    expect(getDaysBetween(date('2024-02-28'), date('2024-03-01'))).toBe(2);
  });

  it('扱う範囲の端から端まで', () => {
    expect(getDaysBetween(date('0001-01-01'), date('9999-12-31'))).toBe(
      3652058,
    );
  });

  it(`抜き取りの ${SAMPLE_COUNT} 組で Temporal の until と同じ`, () => {
    const random = createRandom(2);
    let mismatches = 0;
    for (let index = 0; index < SAMPLE_COUNT; index += 1) {
      const start = randomPlainDate(random);
      const end = randomPlainDate(random);
      if (
        getDaysBetween(date(start.toString()), date(end.toString())) !==
        start.until(end).days
      ) {
        mismatches += 1;
      }
    }
    expect(mismatches).toBe(0);
  });
});
