import { Temporal } from 'temporal-polyfill';
import from from './from';

describe('from', () => {
  it('Date・エポックからのミリ秒・{ epochMilliseconds } を受け付ける', () => {
    expect(from(new Date('2026-12-03T11:30:00.123Z'))).toBe(
      '2026-12-03T11:30:00.123Z',
    );
    expect(from(0)).toBe('1970-01-01T00:00:00.000Z');
    expect(from(Temporal.Instant.from('2026-12-03T11:30:00.123456Z'))).toBe(
      '2026-12-03T11:30:00.123Z',
    );
  });

  it('Z 付き・オフセット付きの文字列を Z の形に揃える', () => {
    expect(from('2026-12-03T11:30:00Z')).toBe('2026-12-03T11:30:00.000Z');
    expect(from('2026-12-03T20:30:00.5+09:00')).toBe(
      '2026-12-03T11:30:00.500Z',
    );
    expect(from('2026-12-03 20:30+09:00')).toBe('2026-12-03T11:30:00.000Z');
    expect(from('2026-12-03T11:30:00.123456789Z')).toBe(
      '2026-12-03T11:30:00.123Z',
    );
  });

  it('タイムゾーンの無い文字列は timeZone が要る', () => {
    expect(from('2026-12-03T20:30:00.250', { timeZone: 'Asia/Tokyo' })).toBe(
      '2026-12-03T11:30:00.250Z',
    );
    expect(from('2026-12-03T20:30', { timeZone: 'local' })).toBe(
      '2026-12-03T11:30:00.000Z',
    );
    expect(() => from('2026-12-03T20:30:00')).toThrow(
      '"2026-12-03T20:30:00" has no time zone. Pass { timeZone } to read it as the wall-clock time of a place.',
    );
  });

  it('日付だけ・正しくない値は RangeError', () => {
    expect(() => from('2026-12-03')).toThrow(RangeError);
    expect(() => from('2026-12-03T24:00Z')).toThrow(RangeError);
    expect(() => from(1.5)).toThrow(RangeError);
    expect(() => from(new Date(Number.NaN))).toThrow(
      'Invalid Instant: Invalid Date. Expected a valid Date.',
    );
    expect(() => from({ epochMilliseconds: Number.NaN })).toThrow(RangeError);
    expect(() => from(null as unknown as number)).toThrow(RangeError);
  });

  it('0001〜9999 年を外れたら RangeError', () => {
    expect(() => from('0001-01-01T00:00:00+09:00')).toThrow(
      'The resulting Instant is out of range.',
    );
    expect(() => from(8.64e15)).toThrow(RangeError);
  });
});
