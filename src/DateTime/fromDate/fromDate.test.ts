import fromDate from './fromDate';

describe('fromDate', () => {
  it('デフォルトはローカルで読む（テストは Asia/Tokyo）。ミリ秒は切り捨てる', () => {
    expect(fromDate(new Date('2026-12-03T11:30:00.999Z'))).toBe(
      '2026-12-03T20:30:00',
    );
  });

  it('timeZone を指定できる', () => {
    expect(
      fromDate(new Date('2026-12-03T11:30:00Z'), {
        timeZone: 'America/New_York',
      }),
    ).toBe('2026-12-03T06:30:00');
  });

  it('正しくない Date・範囲を外れる Date は RangeError', () => {
    expect(() => fromDate(new Date(Number.NaN))).toThrow(
      'Invalid DateTime: Invalid Date. Expected a valid Date.',
    );
    expect(() =>
      fromDate(new Date('0001-01-01T03:00:00Z'), {
        timeZone: 'America/New_York',
      }),
    ).toThrow('The resulting DateTime is out of range.');
  });
});
