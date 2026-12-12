import type { Month } from '../../Month/types';
import type { MonthDay } from '../types';
import compare from './compare';

const monthDay = (value: string) => value as MonthDay;

describe('compare', () => {
  it('デフォルトは1月始まり（文字列の順）', () => {
    expect(compare(monthDay('01-31'), monthDay('02-01'))).toBe(-1);
    expect(compare(monthDay('12-03'), monthDay('12-03'))).toBe(0);
    expect(compare(monthDay('12-31'), monthDay('01-01'))).toBe(1);
  });

  it('startMonth から数える', () => {
    const options = { startMonth: 4 as Month };
    expect(compare(monthDay('03-31'), monthDay('04-01'), options)).toBe(1);
    expect(compare(monthDay('12-31'), monthDay('01-01'), options)).toBe(-1);
    expect(compare(monthDay('04-02'), monthDay('04-01'), options)).toBe(1);
  });

  it('正しくない startMonth は RangeError', () => {
    expect(() =>
      compare(monthDay('01-01'), monthDay('01-02'), {
        startMonth: 0 as Month,
      }),
    ).toThrow(RangeError);
  });
});
