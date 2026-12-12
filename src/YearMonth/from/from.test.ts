import { Temporal } from 'temporal-polyfill';
import from from './from';

describe('from', () => {
  describe('文字列', () => {
    it('年月はそのまま返す', () => {
      expect(from('2026-12')).toBe('2026-12');
    });

    it('日付・日時はどの月かを返す', () => {
      expect(from('2026-12-03')).toBe('2026-12');
      expect(from('2026-12-31T23:59:59')).toBe('2026-12');
    });

    it('closingDay を指定すると、日付・日時は何月分かを返す', () => {
      expect(from('2026-12-21', { closingDay: 20 })).toBe('2027-01');
      expect(from('2026-12-20T23:00', { closingDay: 20 })).toBe('2026-12');
    });

    it('年月の文字列には closingDay は効かない', () => {
      expect(from('2026-12', { closingDay: 20 })).toBe('2026-12');
    });

    it('dayStartHour を指定すると、月の1日の区切りより前は前の月', () => {
      expect(from('2027-01-01T03:00', { dayStartHour: 4 })).toBe('2026-12');
    });

    it('Z 付き・オフセット付きの扱いは CalendarDate.from と同じ', () => {
      expect(() => from('2026-12-31T20:00:00Z')).toThrow(RangeError);
      expect(from('2026-12-31T20:00:00Z', { timeZone: 'Asia/Tokyo' })).toBe(
        '2027-01',
      );
      expect(
        from('2026-12-31T20:00:00-05:00', { timeZone: 'Asia/Tokyo' }),
      ).toBe('2027-01');
      expect(from('2026-12-31T20:00:00-05:00', { offset: 'ignore' })).toBe(
        '2026-12',
      );
    });

    it.each([
      ['13 月', '2026-13'],
      ['実在しない日', '2026-02-30'],
      ['区切りの無い形', '202612'],
      ['表示用の形', '2026/12'],
      ['0 年', '0000-12'],
    ])('%sは RangeError（%s）', (_, value) => {
      expect(() => from(value)).toThrow(RangeError);
    });

    it('エラーのメッセージに、値と期待する形を含める', () => {
      expect(() => from('2026/12')).toThrow(
        'Invalid YearMonth: "2026/12". Expected "YYYY-MM" (years 0001-9999).',
      );
    });

    it('締め日で 9999年12月より後になる場合と、正しくない締め日は RangeError', () => {
      expect(() => from('9999-12-25', { closingDay: 20 })).toThrow(
        'The resulting YearMonth is out of range.',
      );
      expect(() => from('2026-12-03', { closingDay: 1.5 })).toThrow(RangeError);
    });
  });

  describe('オブジェクト', () => {
    it('{ year, month } を年月にする', () => {
      expect(from({ year: 2026, month: 12 })).toBe('2026-12');
      expect(from({ year: 1, month: 1 })).toBe('0001-01');
    });

    it('Temporal の PlainYearMonth（ISO の暦）をそのまま渡せる', () => {
      expect(from(Temporal.PlainYearMonth.from('2026-12'))).toBe('2026-12');
    });

    it('ISO 以外の暦の Temporal のオブジェクトは RangeError', () => {
      const date = Temporal.PlainDate.from('2026-12-03').withCalendar('hebrew');
      expect(() => from(date)).toThrow(RangeError);
    });

    it('正しくない年月・数でない値は RangeError', () => {
      expect(() => from({ year: 2026, month: 13 })).toThrow(RangeError);
      expect(() => from({ year: 10000, month: 1 })).toThrow(RangeError);
      expect(() =>
        from({ year: 2026 } as unknown as { year: number; month: number }),
      ).toThrow(RangeError);
    });
  });
});
