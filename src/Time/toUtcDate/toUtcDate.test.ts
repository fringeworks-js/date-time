import type { CalendarDate } from '../../CalendarDate/types';
import type { Time } from '../types';
import toUtcDate from './toUtcDate';

describe('toUtcDate', () => {
  it('日付を省くと、getTime() が0時からのミリ秒', () => {
    expect(toUtcDate('01:00:00' as Time).getTime()).toBe(3_600_000);
  });

  it('日付を渡すと、その日の UTC の時刻', () => {
    expect(
      toUtcDate('20:30:00' as Time, '0050-01-01' as CalendarDate).toISOString(),
    ).toBe('0050-01-01T20:30:00.000Z');
  });
});
