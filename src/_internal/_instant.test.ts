import { fromEpochMillisecondsChecked, isInstant } from './_instant';

describe('_instant', () => {
  it('0001〜9999 年の両端を受け付け、外は RangeError', () => {
    expect(
      fromEpochMillisecondsChecked(Date.parse('0001-01-01T00:00:00.000Z')),
    ).toBe('0001-01-01T00:00:00.000Z');
    expect(
      fromEpochMillisecondsChecked(Date.parse('9999-12-31T23:59:59.999Z')),
    ).toBe('9999-12-31T23:59:59.999Z');
    expect(() =>
      fromEpochMillisecondsChecked(Date.parse('0001-01-01T00:00:00.000Z') - 1),
    ).toThrow('The resulting Instant is out of range.');
    expect(() =>
      fromEpochMillisecondsChecked(Date.parse('9999-12-31T23:59:59.999Z') + 1),
    ).toThrow(RangeError);
  });

  it('実在しない日時は瞬間でない', () => {
    expect(isInstant('2026-02-30T00:00:00.000Z')).toBe(false);
  });

  it('0000 年は瞬間でない（`Date` では読めるが、範囲の外）', () => {
    expect(isInstant('0000-06-01T00:00:00.000Z')).toBe(false);
    expect(isInstant('0000-12-31T23:59:59.999Z')).toBe(false);
    expect(isInstant('0001-01-01T00:00:00.000Z')).toBe(true);
  });
});
