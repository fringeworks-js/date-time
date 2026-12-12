import type { DayOfWeek } from '../types';
import getDaysUntil from './getDaysUntil';

describe('getDaysUntil', () => {
  it('次のその曜日まで何日か（0〜6）', () => {
    expect(getDaysUntil(5, 1)).toBe(3);
    expect(getDaysUntil(1, 5)).toBe(4);
    expect(getDaysUntil(3, 3)).toBe(0);
  });

  it('正しくない曜日は RangeError', () => {
    expect(() => getDaysUntil(0 as DayOfWeek, 1)).toThrow('Invalid from: 0.');
    expect(() => getDaysUntil(1, 8 as DayOfWeek)).toThrow('Invalid to: 8.');
  });
});
