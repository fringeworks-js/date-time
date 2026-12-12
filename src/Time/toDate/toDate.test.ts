import type { CalendarDate } from '../../CalendarDate/types';
import type { Time } from '../types';
import toDate from './toDate';

describe('toDate', () => {
  it('日付を省くと 1970-01-01 のローカルの時刻（テストは Asia/Tokyo）', () => {
    const date = toDate('20:30:15' as Time);
    expect(date.toISOString()).toBe('1970-01-01T11:30:15.000Z');
    expect(
      new Intl.DateTimeFormat('ja-JP', {
        hour: 'numeric',
        minute: '2-digit',
      }).format(date),
    ).toBe('20:30');
  });

  it('日付を渡すと、その日の時刻', () => {
    expect(
      toDate('20:30:00' as Time, '2026-12-03' as CalendarDate).toISOString(),
    ).toBe('2026-12-03T11:30:00.000Z');
    expect(
      toDate('00:30:00' as Time, '0050-01-01' as CalendarDate).getFullYear(),
    ).toBe(50);
  });
});
