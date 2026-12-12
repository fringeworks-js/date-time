import type { CalendarDate } from '../../CalendarDate/types';
import type { DateTime } from '../../DateTime/types';
import type { YearMonth } from '../../YearMonth/types';
import contains from './contains';

describe('contains', () => {
  it('日付・日時・年月が、その年に入っているか', () => {
    expect(contains(2026, '2026-12-31' as CalendarDate)).toBe(true);
    expect(contains(2026, '2027-01-01' as CalendarDate)).toBe(false);
    expect(contains(2026, '2026-12-31T23:59:59' as DateTime)).toBe(true);
    expect(contains(2026, '2026-01' as YearMonth)).toBe(true);
    expect(contains(2026, '2025-12' as YearMonth)).toBe(false);
  });
});
