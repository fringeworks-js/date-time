import { Temporal } from 'temporal-polyfill';
import from from './from';

describe('from', () => {
  it('秒の無い形・1秒より細かい値を秒までに揃える', () => {
    expect(from('20:30')).toBe('20:30:00');
    expect(from('20:30:15')).toBe('20:30:15');
    expect(from('20:30:15.999999999')).toBe('20:30:15');
  });

  it('日時の文字列は時刻の部分を取る', () => {
    expect(from('2026-12-03T20:30')).toBe('20:30:00');
    expect(from('2026-12-03 20:30:15.5')).toBe('20:30:15');
  });

  it('Z 付き・オフセット付きは DateTime.from と同じ扱い', () => {
    expect(() => from('2026-12-03T11:30:00Z')).toThrow(RangeError);
    expect(from('2026-12-03T11:30:00Z', { timeZone: 'Asia/Tokyo' })).toBe(
      '20:30:00',
    );
    expect(from('2026-12-03T20:30:00+05:00', { offset: 'ignore' })).toBe(
      '20:30:00',
    );
  });

  it('{ hour, minute?, second? } と Temporal の PlainTime を受け付ける', () => {
    expect(from({ hour: 20 })).toBe('20:00:00');
    expect(from({ hour: 20, minute: 30, second: 15 })).toBe('20:30:15');
    expect(from(Temporal.PlainTime.from('20:30:15.123'))).toBe('20:30:15');
  });

  it('24時を超える時刻は ExtendedTime を案内する', () => {
    expect(() => from('25:00')).toThrow('ExtendedTime.from');
    expect(() => from('24:00')).toThrow('ExtendedTime.toTime');
    expect(() => from({ hour: 25 })).toThrow('ExtendedTime.from');
  });

  it.each([
    '48:00',
    '20:60',
    '2026-12-03',
    '2026-12',
    '20:30Z',
    '20:30+09:00',
    '2030',
    '20:30:15.1234567890',
  ])('ほかの形は RangeError（%s）', (value) => {
    expect(() => from(value)).toThrow(RangeError);
  });

  it('正しくないオブジェクトは RangeError', () => {
    expect(() => from({ hour: 20, minute: 60 })).toThrow(RangeError);
    expect(() => from({ hour: 20.5 })).toThrow(RangeError);
    expect(() => from({ minute: 30 } as never)).toThrow(
      'Expected { hour, minute?, second? }.',
    );
    expect(() => from({ hour: 20, minute: '30' } as never)).toThrow(RangeError);
    expect(() => from(null as never)).toThrow(
      'Expected a string or { hour, minute?, second? }.',
    );
  });
});
