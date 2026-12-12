import {
  SAMPLE_COUNT,
  createRandom,
  randomPlainDate,
} from '../../../test/random';
import type { CalendarDate } from '../types';
import getYearsBetween from './getYearsBetween';

const date = (value: string) => value as CalendarDate;

describe('getYearsBetween', () => {
  it('満年数を返す（誕生日の前日までは前の年齢）', () => {
    expect(getYearsBetween(date('2000-12-03'), date('2026-12-02'))).toBe(25);
    expect(getYearsBetween(date('2000-12-03'), date('2026-12-03'))).toBe(26);
    expect(getYearsBetween(date('2026-12-03'), date('2026-12-03'))).toBe(0);
  });

  it('2月29日の記念日は、うるう年でない年は2月28日として数える', () => {
    expect(getYearsBetween(date('2024-02-29'), date('2025-02-27'))).toBe(0);
    expect(getYearsBetween(date('2024-02-29'), date('2025-02-28'))).toBe(1);
    expect(getYearsBetween(date('2024-02-29'), date('2028-02-28'))).toBe(3);
    expect(getYearsBetween(date('2024-02-29'), date('2028-02-29'))).toBe(4);
  });

  it('end が start より前なら、入れ替えて数えた年数を負の数にする', () => {
    expect(getYearsBetween(date('2026-12-03'), date('2000-12-03'))).toBe(-26);
    expect(getYearsBetween(date('2025-02-28'), date('2024-02-29'))).toBe(-1);
  });

  it(`抜き取りの ${SAMPLE_COUNT} 組で Temporal の until（largestUnit: 'years'）と同じ（2月29日を除く）`, () => {
    const random = createRandom(3);
    let mismatches = 0;
    let count = 0;
    while (count < SAMPLE_COUNT) {
      const start = randomPlainDate(random);
      const end = randomPlainDate(random);
      // 2月29日は数え方を決めて変えているので、上の例で確かめる
      if (
        (start.month === 2 && start.day === 29) ||
        (end.month === 2 && end.day === 29)
      ) {
        continue;
      }
      count += 1;
      if (
        getYearsBetween(date(start.toString()), date(end.toString())) !==
        start.until(end, { largestUnit: 'years' }).years
      ) {
        mismatches += 1;
      }
    }
    expect(mismatches).toBe(0);
  });
});
