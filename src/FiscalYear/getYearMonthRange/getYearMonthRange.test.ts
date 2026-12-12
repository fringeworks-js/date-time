import getYearMonthRange from './getYearMonthRange';

describe('getYearMonthRange', () => {
  it('年度の年月の範囲', () => {
    expect(getYearMonthRange(2026)).toEqual({
      start: '2026-04',
      end: '2027-03',
    });
    expect(getYearMonthRange(2027, { naming: 'endYear' })).toEqual({
      start: '2026-04',
      end: '2027-03',
    });
  });
});
