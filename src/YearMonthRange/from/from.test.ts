import countMonths from '../countMonths';
import getExclusiveEnd from '../getExclusiveEnd';
import from from './from';

describe('from', () => {
  it('excludeEnd なら、終わりを除いた範囲にする', () => {
    const options = { excludeEnd: true };
    const range = from({ start: '2026-04', end: '2027-04' }, options);
    expect(range).toEqual({ start: '2026-04', end: '2027-03' });
    expect(countMonths(range)).toBe(12);
    expect(getExclusiveEnd(range)).toBe('2027-04');
    expect(from('2026-10/2027-01', options)).toEqual({
      start: '2026-10',
      end: '2026-12',
    });
    expect(from('2026-04/..', options)).toEqual({
      start: '2026-04',
      end: null,
    });
    // 日付は、締め日に合わせて年月にしてから除く
    expect(
      from(
        { start: '2026-03-21', end: '2026-05-21' },
        { closingDay: 20, excludeEnd: true },
      ),
    ).toEqual({ start: '2026-04', end: '2026-05' });
  });

  it('excludeEnd で1か月も残らなければ RangeError', () => {
    expect(() => from('2026-04/2026-04', { excludeEnd: true })).toThrow(
      'Expected start to be before end (excludeEnd is set).',
    );
    expect(() => from('../0001-01', { excludeEnd: true })).toThrow(RangeError);
  });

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
