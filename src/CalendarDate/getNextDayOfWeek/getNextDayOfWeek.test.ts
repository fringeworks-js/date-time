import type { CalendarDate } from '../types';
import getNextDayOfWeek from './getNextDayOfWeek';

const date = (value: string) => value as CalendarDate;

describe('getNextDayOfWeek', () => {
  it('次のその曜日の日付を返す', () => {
    // 2026-12-03 は木曜
    expect(getNextDayOfWeek(date('2026-12-03'), 1)).toBe('2026-12-07');
    expect(getNextDayOfWeek(date('2026-12-03'), 5)).toBe('2026-12-04');
    expect(getNextDayOfWeek(date('2026-12-03'), 7)).toBe('2026-12-06');
  });

  it('その曜日の日なら7日後。inclusive: true なら同じ日', () => {
    expect(getNextDayOfWeek(date('2026-12-03'), 4)).toBe('2026-12-10');
    expect(getNextDayOfWeek(date('2026-12-03'), 4, { inclusive: true })).toBe(
      '2026-12-03',
    );
  });

  it('0 は日曜として受け付ける', () => {
    expect(getNextDayOfWeek(date('2026-12-03'), 0)).toBe('2026-12-06');
  });

  it('正しくない曜日・9999年12月31日より後になる場合は RangeError', () => {
    expect(() => getNextDayOfWeek(date('2026-12-03'), 1.5 as 1)).toThrow(
      RangeError,
    );
    expect(() => getNextDayOfWeek(date('9999-12-31'), 1)).toThrow(RangeError);
  });
});
