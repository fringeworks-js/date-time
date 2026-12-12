import from from './from';

describe('from', () => {
  it('オブジェクト・ISO 8601 の範囲の文字列を読む', () => {
    expect(from({ start: '2026-04', end: { year: 2027, month: 3 } })).toEqual({
      start: '2026-04',
      end: '2027-03',
    });
    expect(from('2026-04/2027-03')).toEqual({
      start: '2026-04',
      end: '2027-03',
    });
    expect(from('2026-04/..')).toEqual({ start: '2026-04', end: null });
    expect(from({})).toEqual({ start: null, end: null });
  });

  it('端のオプション（closingDay）を渡せる', () => {
    expect(
      from({ start: '2026-03-25', end: '2026-04-10' }, { closingDay: 20 }),
    ).toEqual({
      start: '2026-04',
      end: '2026-04',
    });
  });

  it('逆の順・読めない値は RangeError', () => {
    expect(() => from('2027-03/2026-04')).toThrow(
      'Invalid YearMonthRange: "2027-03/2026-04". Expected start to be on or before end.',
    );
    expect(() => from('2026-04')).toThrow(RangeError);
  });
});
