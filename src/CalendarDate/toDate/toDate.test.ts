import type { CalendarDate } from '../types';
import toDate from './toDate';

describe('toDate', () => {
  it('ローカルの0時の Date にする（テストは Asia/Tokyo）', () => {
    const date = toDate('2026-12-03' as CalendarDate);
    expect(date.getFullYear()).toBe(2026);
    expect(date.getMonth()).toBe(11);
    expect(date.getDate()).toBe(3);
    expect(date.getHours()).toBe(0);
    expect(date.toISOString()).toBe('2026-12-02T15:00:00.000Z');
  });

  it('0〜99 年も、1900 年代にならない', () => {
    const date = toDate('0050-01-01' as CalendarDate);
    expect(date.getFullYear()).toBe(50);
    expect(date.getMonth()).toBe(0);
    expect(date.getDate()).toBe(1);
  });

  it('Intl.DateTimeFormat に timeZone を付けずに渡すと、その日として書式化される', () => {
    const text = new Intl.DateTimeFormat('ja-JP', {
      month: 'long',
      day: 'numeric',
    }).format(toDate('2026-12-03' as CalendarDate));
    expect(text).toBe('12月3日');
  });
});
