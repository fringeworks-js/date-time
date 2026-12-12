import type { DayOfWeek } from '../types';
import isWeekend from './isWeekend';

describe('isWeekend', () => {
  it('デフォルトは土日', () => {
    expect(
      [1, 2, 3, 4, 5, 6, 7].map((day) => isWeekend(day as DayOfWeek)),
    ).toEqual([false, false, false, false, false, true, true]);
  });

  it('weekend を渡せる（0 も日曜）', () => {
    expect(isWeekend(5, { weekend: [5, 6] })).toBe(true);
    expect(isWeekend(7, { weekend: [5, 6] })).toBe(false);
    expect(isWeekend(7, { weekend: [0] })).toBe(true);
  });

  it('正しくない曜日・weekend は RangeError', () => {
    expect(() => isWeekend(8 as DayOfWeek)).toThrow(RangeError);
    expect(() => isWeekend(1, { weekend: [1, 9 as DayOfWeek] })).toThrow(
      'Invalid weekend: 9.',
    );
    expect(() =>
      isWeekend(1, { weekend: 6 as unknown as DayOfWeek[] }),
    ).toThrow('Invalid weekend: 6. Expected an array of days of the week.');
  });
});
