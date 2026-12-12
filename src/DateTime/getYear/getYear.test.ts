import getDayOfMonth from '../getDayOfMonth/getDayOfMonth';
import getHour from '../getHour/getHour';
import getMinute from '../getMinute/getMinute';
import getMonth from '../getMonth/getMonth';
import getSecond from '../getSecond/getSecond';
import type { DateTime } from '../types';
import getYear from './getYear';

describe('部分の数', () => {
  it('年・月・日・時・分・秒を返す', () => {
    const dateTime = '2026-12-03T20:30:15' as DateTime;
    expect(getYear(dateTime)).toBe(2026);
    expect(getMonth(dateTime)).toBe(12);
    expect(getDayOfMonth(dateTime)).toBe(3);
    expect(getHour(dateTime)).toBe(20);
    expect(getMinute(dateTime)).toBe(30);
    expect(getSecond(dateTime)).toBe(15);
  });
});
