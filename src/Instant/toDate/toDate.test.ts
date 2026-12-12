import toEpochMilliseconds from '../toEpochMilliseconds/toEpochMilliseconds';
import type { Instant } from '../types';
import toDate from './toDate';

describe('toDate・toEpochMilliseconds', () => {
  it('Date・エポックからのミリ秒にする', () => {
    const instant = '2026-12-03T11:30:00.123Z' as Instant;
    expect(toDate(instant).toISOString()).toBe(instant);
    expect(toEpochMilliseconds(instant)).toBe(
      Date.UTC(2026, 11, 3, 11, 30, 0, 123),
    );
  });
});
