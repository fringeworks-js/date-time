import { Temporal } from 'temporal-polyfill';
import from from './from';

describe('from', () => {
  it('週の文字列はそのまま返す', () => {
    expect(from('2026-W49')).toBe('2026-W49');
  });

  it('日付・日時はどの週かを返す（年末年始は週の年になる）', () => {
    expect(from('2026-12-31')).toBe('2026-W53');
    expect(from('2027-01-01')).toBe('2026-W53');
    expect(from('2027-01-04')).toBe('2027-W01');
    expect(from('2021-01-03')).toBe('2020-W53');
    expect(from('2026-12-03T20:30')).toBe('2026-W49');
  });

  it('dayStartHour・timeZone も考える', () => {
    // 2027-01-04 は月曜
    expect(from('2027-01-04T03:00', { dayStartHour: 4 })).toBe('2026-W53');
    expect(from('2027-01-03T16:00:00Z', { timeZone: 'Asia/Tokyo' })).toBe(
      '2027-W01',
    );
  });

  it('{ weekYear, week } と日付のオブジェクトを受け付ける', () => {
    expect(from({ weekYear: 2026, week: 49 })).toBe('2026-W49');
    expect(from({ year: 2027, month: 1, day: 1 })).toBe('2026-W53');
    expect(from(Temporal.PlainDate.from('2027-01-01'))).toBe('2026-W53');
  });

  it('正しくない値は RangeError', () => {
    expect(() => from('2027-W53')).toThrow(RangeError);
    expect(() => from('2026-12')).toThrow(RangeError);
    expect(() => from({ weekYear: 2027, week: 53 })).toThrow(RangeError);
    expect(() => from({ year: 2026, month: 2, day: 30 })).toThrow(RangeError);
  });
});
