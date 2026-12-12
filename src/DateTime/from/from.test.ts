import { Temporal } from 'temporal-polyfill';
import from from './from';

describe('from', () => {
  it('日時の文字列を秒まで揃える', () => {
    expect(from('2026-12-03T20:30:00')).toBe('2026-12-03T20:30:00');
    expect(from('2026-12-03T20:30')).toBe('2026-12-03T20:30:00');
    expect(from('2026-12-03 20:30:15')).toBe('2026-12-03T20:30:15');
    expect(from('2026-12-03T20:30:59.999')).toBe('2026-12-03T20:30:59');
  });

  it('Z 付きは timeZone を指定するとその場所の日時にし、無ければ RangeError', () => {
    expect(from('2026-12-03T11:30:00Z', { timeZone: 'Asia/Tokyo' })).toBe(
      '2026-12-03T20:30:00',
    );
    expect(from('2026-12-03T11:30:00.000Z', { timeZone: 'local' })).toBe(
      '2026-12-03T20:30:00',
    );
    expect(() => from('2026-12-03T11:30:00Z')).toThrow(
      '"2026-12-03T11:30:00Z" is a UTC time (Z).',
    );
  });

  it('オフセット付きは timeZone か offset: ignore が要る', () => {
    expect(
      from('2026-12-03T20:30:00+09:00', { timeZone: 'America/New_York' }),
    ).toBe('2026-12-03T06:30:00');
    expect(from('2026-12-03T20:30:00+09:00', { offset: 'ignore' })).toBe(
      '2026-12-03T20:30:00',
    );
    expect(() => from('2026-12-03T20:30:00+09:00')).toThrow(RangeError);
  });

  it('タイムゾーンの無い文字列は、timeZone を指定してもそのまま読む', () => {
    expect(from('2026-12-03T20:30', { timeZone: 'UTC' })).toBe(
      '2026-12-03T20:30:00',
    );
  });

  it('日付だけ・年月・ほかの形は RangeError', () => {
    expect(() => from('2026-12-03')).toThrow(RangeError);
    expect(() => from('2026-12')).toThrow(RangeError);
    expect(() => from('2026/12/03 20:30')).toThrow(RangeError);
    expect(() => from('2026-12-03T24:00')).toThrow(RangeError);
  });

  it('タイムゾーンで読んだ結果が 0001〜9999 年を外れたら RangeError', () => {
    expect(() =>
      from('0001-01-01T00:00:00+09:00', { timeZone: 'UTC' }),
    ).toThrow('The resulting DateTime is out of range.');
  });

  it('オブジェクト・Temporal の PlainDateTime を受け付ける（時・分・秒は省ける）', () => {
    expect(from({ year: 2026, month: 12, day: 3, hour: 20, minute: 30 })).toBe(
      '2026-12-03T20:30:00',
    );
    expect(from({ year: 2026, month: 12, day: 3 })).toBe('2026-12-03T00:00:00');
    expect(from(Temporal.PlainDateTime.from('2026-12-03T20:30:15.999'))).toBe(
      '2026-12-03T20:30:15',
    );
  });

  it('正しくないオブジェクトは RangeError', () => {
    expect(() => from({ year: 2026, month: 2, day: 29 })).toThrow(RangeError);
    expect(() => from({ year: 2026, month: 12, day: 3, hour: 24 })).toThrow(
      RangeError,
    );
    expect(() =>
      from({
        year: 2026,
        month: 12,
        day: 3,
        minute: '30' as unknown as number,
      }),
    ).toThrow(RangeError);
  });
});
