import { Temporal } from 'temporal-polyfill';
import from from './from';

describe('from', () => {
  it('年・年月・日付の文字列を受け付ける', () => {
    expect(from('2026')).toBe('2026');
    expect(from('2026-12')).toBe('2026-12');
    expect(from('2026-12-03')).toBe('2026-12-03');
  });

  it('日時の文字列は日付の精度になる', () => {
    expect(from('2026-12-03T20:30')).toBe('2026-12-03');
    expect(from('2026-12-04T03:00', { dayStartHour: 4 })).toBe('2026-12-03');
    expect(() => from('2026-12-03T11:30:00Z')).toThrow(RangeError);
    expect(from('2026-12-31T20:00:00Z', { timeZone: 'Asia/Tokyo' })).toBe(
      '2027-01-01',
    );
  });

  it('数は年', () => {
    expect(from(2026)).toBe('2026');
    expect(from(1)).toBe('0001');
  });

  it('{ year, month?, day? } と Temporal のオブジェクトを受け付ける', () => {
    expect(from({ year: 2026 })).toBe('2026');
    expect(from({ year: 2026, month: 12 })).toBe('2026-12');
    expect(from({ year: 2026, month: 12, day: 3 })).toBe('2026-12-03');
    expect(from(Temporal.PlainYearMonth.from('2026-12'))).toBe('2026-12');
    expect(from(Temporal.PlainDate.from('2026-12-03'))).toBe('2026-12-03');
  });

  it('月を省いて日だけ、数でないプロパティは RangeError', () => {
    expect(() => from({ year: 2026, day: 3 })).toThrow(
      'Expected { year, month?, day? }.',
    );
    expect(() => from({ year: 2026, month: '12' } as never)).toThrow(
      RangeError,
    );
    expect(() => from({ year: 2026, month: 12, day: '3' } as never)).toThrow(
      RangeError,
    );
  });

  it.each([0, 10000, 1.5, '0000', '26', '2026-13', '2026-02-30', '20261203'])(
    '実在しない値・ほかの形は RangeError（%s）',
    (value) => {
      expect(() => from(value)).toThrow(RangeError);
    },
  );

  it.each([
    { year: 0 },
    { year: 2026, month: 13 },
    { year: 2026, month: 2, day: 30 },
  ])('実在しないオブジェクトは RangeError（%o）', (value) => {
    expect(() => from(value)).toThrow(RangeError);
  });
});
