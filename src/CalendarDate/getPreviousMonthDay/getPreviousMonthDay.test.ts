import type { MonthDay } from '../../MonthDay/types';
import type { CalendarDate } from '../types';
import getPreviousMonthDay from './getPreviousMonthDay';

const date = (value: string) => value as CalendarDate;
const monthDay = (value: string) => value as MonthDay;

describe('getPreviousMonthDay', () => {
  it('前のその月日（当日なら1年前、inclusive なら当日）', () => {
    expect(getPreviousMonthDay(date('2026-12-03'), monthDay('12-24'))).toBe(
      '2025-12-24',
    );
    expect(getPreviousMonthDay(date('2026-12-25'), monthDay('12-24'))).toBe(
      '2026-12-24',
    );
    expect(getPreviousMonthDay(date('2026-12-24'), monthDay('12-24'))).toBe(
      '2025-12-24',
    );
    expect(
      getPreviousMonthDay(date('2026-12-24'), monthDay('12-24'), {
        inclusive: true,
      }),
    ).toBe('2026-12-24');
  });

  it('2月29日は、うるう年でない年は2月28日（mar1 で3月1日）', () => {
    const leapDay = monthDay('02-29');
    expect(getPreviousMonthDay(date('2026-12-03'), leapDay)).toBe('2026-02-28');
    expect(
      getPreviousMonthDay(date('2026-12-03'), leapDay, { leapDay: 'mar1' }),
    ).toBe('2026-03-01');
    expect(getPreviousMonthDay(date('2024-02-29'), leapDay)).toBe('2023-02-28');
  });

  it('0001年1月1日より前は RangeError', () => {
    expect(() =>
      getPreviousMonthDay(date('0001-01-01'), monthDay('12-31')),
    ).toThrow(RangeError);
  });
});
