import from from './from';

describe('from', () => {
  it('オブジェクトの端を CalendarDate.from で読む', () => {
    expect(
      from({ start: '2026-12-01', end: { year: 2026, month: 12, day: 7 } }),
    ).toEqual({ start: '2026-12-01', end: '2026-12-07' });
    expect(from({ start: '2026-12-01T09:00:00' })).toEqual({
      start: '2026-12-01',
      end: null,
    });
    expect(from({ start: undefined, end: null })).toEqual({
      start: null,
      end: null,
    });
  });

  it('ISO 8601 の範囲の文字列を読む（開いた端は ..）', () => {
    expect(from('2026-12-01/2026-12-07')).toEqual({
      start: '2026-12-01',
      end: '2026-12-07',
    });
    expect(from('../2026-12-07')).toEqual({ start: null, end: '2026-12-07' });
    expect(from('2026-12-01/..')).toEqual({ start: '2026-12-01', end: null });
  });

  it('端のオプションを渡せる', () => {
    expect(from('2026-12-01T20:00:00Z/..', { timeZone: 'Asia/Tokyo' })).toEqual(
      { start: '2026-12-02', end: null },
    );
  });

  it('逆の順・読めない値は RangeError', () => {
    expect(() => from('2026-12-07/2026-12-01')).toThrow(
      'Invalid DateRange: "2026-12-07/2026-12-01". Expected start to be on or before end.',
    );
    expect(() => from('2026-12-01/')).toThrow(RangeError);
    expect(() => from('2026-12-01/P7D')).toThrow(RangeError);
    expect(() => from({ start: '2026-02-30' })).toThrow(RangeError);
    expect(() => from(null as unknown as string)).toThrow(RangeError);
  });
});
