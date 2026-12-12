import type { FiscalQuarter } from '../types';
import getRange from './getRange';

const quarter = (value: string) => value as FiscalQuarter;

describe('getRange', () => {
  it('四半期の日付の範囲', () => {
    expect(getRange(quarter('2026-Q1'))).toEqual({
      start: '2026-04-01',
      end: '2026-06-30',
    });
    expect(getRange(quarter('2026-Q4'))).toEqual({
      start: '2027-01-01',
      end: '2027-03-31',
    });
    expect(getRange(quarter('2026-Q1'), { startMonth: 1 })).toEqual({
      start: '2026-01-01',
      end: '2026-03-31',
    });
    expect(getRange(quarter('2026-Q1'), { closingDay: 20 })).toEqual({
      start: '2026-03-21',
      end: '2026-06-20',
    });
  });
});
