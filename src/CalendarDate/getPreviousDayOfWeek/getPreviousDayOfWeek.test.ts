import type { CalendarDate } from '../types';
import getPreviousDayOfWeek from './getPreviousDayOfWeek';

const date = (value: string) => value as CalendarDate;

describe('getPreviousDayOfWeek', () => {
  it('前のその曜日の日付を返す', () => {
    // 2026-12-03 は木曜
    expect(getPreviousDayOfWeek(date('2026-12-03'), 1)).toBe('2026-11-30');
    expect(getPreviousDayOfWeek(date('2026-12-03'), 5)).toBe('2026-11-27');
    expect(getPreviousDayOfWeek(date('2026-12-03'), 7)).toBe('2026-11-29');
  });

  it('その曜日の日なら7日前。inclusive: true なら同じ日', () => {
    expect(getPreviousDayOfWeek(date('2026-12-03'), 4)).toBe('2026-11-26');
    expect(
      getPreviousDayOfWeek(date('2026-12-03'), 4, { inclusive: true }),
    ).toBe('2026-12-03');
  });

  it('0 は日曜として受け付ける', () => {
    expect(getPreviousDayOfWeek(date('2026-12-03'), 0)).toBe('2026-11-29');
  });

  it('0001年1月1日より前になる場合は RangeError', () => {
    expect(() => getPreviousDayOfWeek(date('0001-01-01'), 7)).toThrow(
      RangeError,
    );
  });
});
