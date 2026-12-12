import type { CalendarDate } from '../../CalendarDate/types';
import type { DateTime } from '../../DateTime/types';
import type { YearMonth } from '../../YearMonth/types';
import type { YearMonthRange } from '../types';
import contains from './contains';

const r = (start: string | null, end: string | null) =>
  ({ start, end }) as YearMonthRange;

describe('contains', () => {
  it('年月・日付・日時が入っているか（両端を含む）', () => {
    const range = r('2026-04', '2027-03');
    expect(contains(range, '2026-04' as YearMonth)).toBe(true);
    expect(contains(range, '2027-03-31' as CalendarDate)).toBe(true);
    expect(contains(range, '2027-04-01T00:00:00' as DateTime)).toBe(false);
    expect(contains(range, '2026-03' as YearMonth)).toBe(false);
  });

  it('closingDay を渡すと締めの期間で判定する（年月は左右されない）', () => {
    const range = r('2026-04', '2027-03');
    expect(
      contains(range, '2026-03-25' as CalendarDate, { closingDay: 20 }),
    ).toBe(true);
    expect(
      contains(range, '2027-03-25' as CalendarDate, { closingDay: 20 }),
    ).toBe(false);
    expect(contains(range, '2026-03' as YearMonth, { closingDay: 20 })).toBe(
      false,
    );
  });

  it('開いた範囲', () => {
    expect(contains(r(null, null), '0001-01' as YearMonth)).toBe(true);
    expect(contains(r('2026-04', null), '9999-12-31' as CalendarDate)).toBe(
      true,
    );
    expect(contains(r(null, '2026-04'), '2026-05' as YearMonth)).toBe(false);
  });
});
