import type { YearMonth } from '../types';
import getRange from './getRange';

const yearMonth = (value: string) => value as YearMonth;

describe('getRange', () => {
  it('月の1日から末日まで（両端を含む）', () => {
    expect(getRange(yearMonth('2026-12'))).toEqual({
      start: '2026-12-01',
      end: '2026-12-31',
    });
    expect(getRange(yearMonth('2024-02'))).toEqual({
      start: '2024-02-01',
      end: '2024-02-29',
    });
  });

  it('closingDay を指定すると、締めの期間になる', () => {
    expect(getRange(yearMonth('2026-12'), { closingDay: 20 })).toEqual({
      start: '2026-11-21',
      end: '2026-12-20',
    });
    expect(getRange(yearMonth('2027-01'), { closingDay: 20 })).toEqual({
      start: '2026-12-21',
      end: '2027-01-20',
    });
  });

  it('その月の日数より大きい締め日は末日として扱い、期間は隙間なく続く', () => {
    expect(getRange(yearMonth('2026-02'), { closingDay: 30 })).toEqual({
      start: '2026-01-31',
      end: '2026-02-28',
    });
    expect(getRange(yearMonth('2026-03'), { closingDay: 30 })).toEqual({
      start: '2026-03-01',
      end: '2026-03-30',
    });
  });

  it("closingDay: 31 と 'last' は暦の月と同じ", () => {
    expect(getRange(yearMonth('2026-04'), { closingDay: 31 })).toEqual({
      start: '2026-04-01',
      end: '2026-04-30',
    });
    expect(getRange(yearMonth('2026-04'), { closingDay: 'last' })).toEqual({
      start: '2026-04-01',
      end: '2026-04-30',
    });
  });

  it('扱う範囲の端', () => {
    expect(getRange(yearMonth('0001-01'))).toEqual({
      start: '0001-01-01',
      end: '0001-01-31',
    });
    expect(getRange(yearMonth('0001-01'), { closingDay: 31 })).toEqual({
      start: '0001-01-01',
      end: '0001-01-31',
    });
    expect(() => getRange(yearMonth('0001-01'), { closingDay: 20 })).toThrow(
      'The resulting CalendarDate is out of range.',
    );
  });
});
