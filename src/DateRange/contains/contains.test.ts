import type { CalendarDate } from '../../CalendarDate/types';
import type { DateTime } from '../../DateTime/types';
import type { DateRange } from '../types';
import contains from './contains';

const range = (start: string | null, end: string | null) =>
  ({ start, end }) as DateRange;

describe('contains', () => {
  it('両端を含む', () => {
    const r = range('2026-12-01', '2026-12-07');
    expect(contains(r, '2026-12-01' as CalendarDate)).toBe(true);
    expect(contains(r, '2026-12-07' as CalendarDate)).toBe(true);
    expect(contains(r, '2026-11-30' as CalendarDate)).toBe(false);
    expect(contains(r, '2026-12-08' as CalendarDate)).toBe(false);
  });

  it('日時は日付の部分で判定する', () => {
    const r = range('2026-12-01', '2026-12-07');
    expect(contains(r, '2026-12-07T23:59:59' as DateTime)).toBe(true);
    expect(contains(r, '2026-12-08T00:00:00' as DateTime)).toBe(false);
  });

  it('開いた範囲', () => {
    expect(
      contains(range('2026-12-01', null), '9999-12-31' as CalendarDate),
    ).toBe(true);
    expect(
      contains(range(null, '2026-12-01'), '0001-01-01' as CalendarDate),
    ).toBe(true);
    expect(
      contains(range(null, '2026-12-01'), '2026-12-02' as CalendarDate),
    ).toBe(false);
  });
});
