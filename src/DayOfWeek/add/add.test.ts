import type { DayOfWeek } from '../types';
import add from './add';

describe('add', () => {
  it('一周する', () => {
    expect(add(7, { days: 1 })).toBe(1);
    expect(add(1, { days: -1 })).toBe(7);
    expect(add(3, { days: 15 })).toBe(4);
    expect(add(3, { days: -16 })).toBe(1);
    expect(add(3, {})).toBe(3);
  });

  it('正しくない曜日・長さは RangeError', () => {
    expect(() => add(0 as DayOfWeek, { days: 1 })).toThrow(
      'Invalid DayOfWeek: 0. Expected an integer from 1 (Monday) to 7 (Sunday).',
    );
    expect(() => add(1, { days: 0.5 })).toThrow(RangeError);
  });
});
