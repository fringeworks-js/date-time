import { Temporal } from 'temporal-polyfill';
import from from './from';

describe('from', () => {
  it('月日の文字列（--MM-DD も）を受け付ける', () => {
    expect(from('12-03')).toBe('12-03');
    expect(from('--12-03')).toBe('12-03');
    expect(from('02-29')).toBe('02-29');
  });

  it('日付・日時の文字列は月日の部分を取る', () => {
    expect(from('2026-12-03')).toBe('12-03');
    expect(from('2026-12-03T20:30')).toBe('12-03');
    expect(from('2026-12-04T03:00', { dayStartHour: 4 })).toBe('12-03');
    expect(from('2026-12-31T20:00:00Z', { timeZone: 'Asia/Tokyo' })).toBe(
      '01-01',
    );
  });

  it('{ month, day } と Temporal の PlainMonthDay・PlainDate を受け付ける', () => {
    expect(from({ month: 2, day: 29 })).toBe('02-29');
    expect(from(Temporal.PlainMonthDay.from('12-03'))).toBe('12-03');
    expect(from(Temporal.PlainDate.from('2026-12-03'))).toBe('12-03');
  });

  it.each(['02-30', '04-31', '13-01', '2026-12', '1203', '2026-02-30'])(
    '実在しない月日・ほかの形は RangeError（%s）',
    (value) => {
      expect(() => from(value)).toThrow(RangeError);
    },
  );

  it('実在しない月日のオブジェクトは丸めずに RangeError', () => {
    expect(() => from({ month: 2, day: 30 })).toThrow(
      'Invalid MonthDay: {"month":2,"day":30}. Expected an existing month and day.',
    );
  });

  it('月の無いオブジェクトは RangeError', () => {
    expect(() => from({ day: 3 })).toThrow(
      'Expected { month, day } or { monthCode, day }.',
    );
    expect(() => from({ monthCode: 'M13L', day: 3 })).toThrow(RangeError);
    expect(() => from(null as never)).toThrow(RangeError);
  });
});
