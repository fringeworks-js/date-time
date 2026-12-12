import from from './from';

describe('from', () => {
  it('オブジェクト・ISO 8601 の範囲の文字列を読む', () => {
    expect(
      from({ start: '2026-12-03T20:00', end: '2026-12-04T06:00:00' }),
    ).toEqual({
      start: '2026-12-03T20:00:00',
      end: '2026-12-04T06:00:00',
    });
    expect(from('2026-12-03T20:00:00/..')).toEqual({
      start: '2026-12-03T20:00:00',
      end: null,
    });
    expect(from({ end: '2026-12-03T20:00:00' })).toEqual({
      start: null,
      end: '2026-12-03T20:00:00',
    });
  });

  it('timeZone を渡せる', () => {
    expect(
      from('2026-12-03T11:00:00Z/2026-12-03T12:00:00Z', {
        timeZone: 'Asia/Tokyo',
      }),
    ).toEqual({ start: '2026-12-03T20:00:00', end: '2026-12-03T21:00:00' });
  });

  it('逆の順・読めない値は RangeError', () => {
    expect(() => from('2026-12-04T06:00:00/2026-12-03T20:00:00')).toThrow(
      RangeError,
    );
    expect(() => from('2026-12-03T20:00:00/PT1H')).toThrow(RangeError);
  });
});
