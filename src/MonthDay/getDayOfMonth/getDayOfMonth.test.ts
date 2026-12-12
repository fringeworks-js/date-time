import type { MonthDay } from '../types';
import getDayOfMonth from './getDayOfMonth';

describe('getDayOfMonth', () => {
  it('日の数', () => {
    expect(getDayOfMonth('12-03' as MonthDay)).toBe(3);
  });
});
