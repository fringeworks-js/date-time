import type { CalendarDate } from '../types';
import getStartOfWeek from './getStartOfWeek';

const date = (value: string) => value as CalendarDate;

describe('getStartOfWeek', () => {
  it('デフォルトは日曜始まり', () => {
    // 2026-12-03 は木曜
    expect(getStartOfWeek(date('2026-12-03'))).toBe('2026-11-29');
    expect(getStartOfWeek(date('2026-11-29'))).toBe('2026-11-29');
    expect(getStartOfWeek(date('2026-12-05'))).toBe('2026-11-29');
  });

  it('weekStartsOn で週の始まりを変えられる', () => {
    expect(getStartOfWeek(date('2026-12-03'), { weekStartsOn: 1 })).toBe(
      '2026-11-30',
    );
    expect(getStartOfWeek(date('2026-11-29'), { weekStartsOn: 1 })).toBe(
      '2026-11-23',
    );
    expect(getStartOfWeek(date('2026-12-03'), { weekStartsOn: 4 })).toBe(
      '2026-12-03',
    );
  });

  it('weekStartsOn の 0 は日曜として受け付ける', () => {
    expect(getStartOfWeek(date('2026-12-03'), { weekStartsOn: 0 })).toBe(
      '2026-11-29',
    );
  });

  it('正しくない weekStartsOn・0001年1月1日より前になる場合は RangeError', () => {
    expect(() =>
      getStartOfWeek(date('2026-12-03'), { weekStartsOn: 8 as 7 }),
    ).toThrow(
      'Invalid weekStartsOn: 8. Expected an integer from 1 (Monday) to 7 (Sunday), or 0 for Sunday.',
    );
    // 0001-01-01 は月曜
    expect(getStartOfWeek(date('0001-01-01'), { weekStartsOn: 1 })).toBe(
      '0001-01-01',
    );
    expect(() => getStartOfWeek(date('0001-01-01'))).toThrow(RangeError);
  });
});
