import type { MonthDay } from '../types';
import getMonth from './getMonth';

describe('getMonth', () => {
  it('月の数', () => {
    expect(getMonth('12-03' as MonthDay)).toBe(12);
  });
});
