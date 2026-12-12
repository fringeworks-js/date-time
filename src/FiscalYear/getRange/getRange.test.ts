import getRange from './getRange';

describe('getRange', () => {
  it('年度の日付の範囲', () => {
    expect(getRange(2026)).toEqual({ start: '2026-04-01', end: '2027-03-31' });
    expect(getRange(2027, { startMonth: 10, naming: 'endYear' })).toEqual({
      start: '2026-10-01',
      end: '2027-09-30',
    });
    expect(getRange(2026, { startMonth: 1 })).toEqual({
      start: '2026-01-01',
      end: '2026-12-31',
    });
  });

  it('closingDay を指定すると締めの期間', () => {
    expect(getRange(2026, { closingDay: 20 })).toEqual({
      start: '2026-03-21',
      end: '2027-03-20',
    });
  });

  it('年度・範囲が正しくなければ RangeError', () => {
    expect(() => getRange(0)).toThrow(RangeError);
    expect(() => getRange(9999)).toThrow(RangeError);
  });
});
