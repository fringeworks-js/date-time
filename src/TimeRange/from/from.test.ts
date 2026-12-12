import from from './from';

describe('from', () => {
  it('端を Time.from で読む', () => {
    expect(from({ start: '09:00', end: { hour: 17 } })).toEqual({
      start: '09:00:00',
      end: '17:00:00',
    });
    expect(from({ start: '2026-12-03T22:00:00' })).toEqual({
      start: '22:00:00',
      end: null,
    });
  });

  it('24時を超える時刻は24時間で折り返す', () => {
    expect(from({ start: '18:00', end: '26:00' })).toEqual({
      start: '18:00:00',
      end: '02:00:00',
    });
    expect(from({ start: '24:00:00', end: '47:59:59' })).toEqual({
      start: '00:00:00',
      end: '23:59:59',
    });
  });

  it('読めない値は RangeError', () => {
    expect(() => from({ start: '48:00' })).toThrow(RangeError);
    expect(() => from({ start: '25:60' })).toThrow(RangeError);
    expect(() => from('09:00/17:00' as never)).toThrow(
      'Invalid TimeRange: "09:00/17:00". Expected { start, end }.',
    );
  });
});
