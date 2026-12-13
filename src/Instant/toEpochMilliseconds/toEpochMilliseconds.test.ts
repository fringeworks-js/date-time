import type { Instant } from '../types';
import toEpochMilliseconds from './toEpochMilliseconds';

describe('toEpochMilliseconds', () => {
  it('エポックからのミリ秒を返す', () => {
    expect(toEpochMilliseconds('1970-01-01T00:00:00.000Z' as Instant)).toBe(0);
    expect(toEpochMilliseconds('2026-12-03T11:30:00.123Z' as Instant)).toBe(
      Date.UTC(2026, 11, 3, 11, 30, 0, 123),
    );
  });

  it('エポックより前は負の数', () => {
    expect(toEpochMilliseconds('1969-12-31T23:59:59.999Z' as Instant)).toBe(-1);
  });

  it('0001〜9999 年の両端', () => {
    expect(toEpochMilliseconds('0001-01-01T00:00:00.000Z' as Instant)).toBe(
      Date.parse('0001-01-01T00:00:00.000Z'),
    );
    expect(toEpochMilliseconds('9999-12-31T23:59:59.999Z' as Instant)).toBe(
      Date.parse('9999-12-31T23:59:59.999Z'),
    );
  });
});
