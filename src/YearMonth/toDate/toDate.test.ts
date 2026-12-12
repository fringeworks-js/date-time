import type { YearMonth } from '../types';
import toDate from './toDate';

describe('toDate', () => {
  it('1日のローカルの0時の Date にする（テストは Asia/Tokyo）', () => {
    expect(toDate('2026-12' as YearMonth).toISOString()).toBe(
      '2026-11-30T15:00:00.000Z',
    );
  });

  it('Intl.DateTimeFormat に timeZone を付けずに渡すと、その年月として書式化される', () => {
    const text = new Intl.DateTimeFormat('ja-JP', {
      year: 'numeric',
      month: 'long',
    }).format(toDate('2026-12' as YearMonth));
    expect(text).toBe('2026年12月');
  });
});
