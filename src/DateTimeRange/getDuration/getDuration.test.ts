import type { DateTimeRange } from '../types';
import getDuration from './getDuration';

describe('getDuration', () => {
  it('長さ（ミリ秒）', () => {
    expect(
      getDuration({
        start: '2026-12-03T20:00:00',
        end: '2026-12-04T06:00:00',
      } as DateTimeRange),
    ).toBe(10 * 3_600_000);
    expect(
      getDuration({
        start: '2026-12-03T20:00:00',
        end: '2026-12-03T20:00:00',
      } as DateTimeRange),
    ).toBe(0);
  });

  it('開いた範囲は RangeError', () => {
    expect(() =>
      getDuration({ start: '2026-12-03T20:00:00', end: null } as DateTimeRange),
    ).toThrow(
      'Invalid DateTimeRange: {"start":"2026-12-03T20:00:00","end":null}. Expected a range with both start and end (open ranges are not supported here).',
    );
  });
});
