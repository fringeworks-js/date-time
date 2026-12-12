import type { DateTimeRange } from '../types';
import toDateRange from './toDateRange';

const r = (start: string | null, end: string | null) =>
  ({ start, end }) as DateTimeRange;

describe('toDateRange', () => {
  it('範囲がかかる日付の範囲（終わりがちょうど0時なら前の日まで）', () => {
    expect(
      toDateRange(r('2026-12-03T20:00:00', '2026-12-04T06:00:00')),
    ).toEqual({
      start: '2026-12-03',
      end: '2026-12-04',
    });
    expect(
      toDateRange(r('2026-12-03T20:00:00', '2026-12-04T00:00:00')),
    ).toEqual({
      start: '2026-12-03',
      end: '2026-12-03',
    });
    expect(
      toDateRange(r('2026-12-01T00:00:00', '2026-12-08T00:00:00')),
    ).toEqual({
      start: '2026-12-01',
      end: '2026-12-07',
    });
  });

  it('長さ0の範囲は始まりの日だけ。開いた端は開いたまま', () => {
    expect(
      toDateRange(r('2026-12-04T00:00:00', '2026-12-04T00:00:00')),
    ).toEqual({
      start: '2026-12-04',
      end: '2026-12-04',
    });
    expect(toDateRange(r(null, '2026-12-04T00:00:00'))).toEqual({
      start: null,
      end: '2026-12-03',
    });
    expect(toDateRange(r('2026-12-04T10:00:00', null))).toEqual({
      start: '2026-12-04',
      end: null,
    });
  });
});
