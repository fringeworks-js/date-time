import { Temporal } from 'temporal-polyfill';
import from from './from';

describe('from', () => {
  describe('文字列', () => {
    it('日付はそのまま返す', () => {
      expect(from('2026-12-03')).toBe('2026-12-03');
    });

    it.each([
      ['T 区切りの日時', '2026-12-03T20:30'],
      ['秒付き', '2026-12-03T20:30:15'],
      ['1秒より細かい値付き', '2026-12-03T23:59:59.999'],
      ['空白区切り（データベースの形）', '2026-12-03 20:30:00'],
    ])('%sは日付の部分を取る', (_, value) => {
      expect(from(value)).toBe('2026-12-03');
    });

    it('dayStartHour を指定すると、区切りより前の時刻は前の日になる', () => {
      expect(from('2026-12-04T03:59', { dayStartHour: 4 })).toBe('2026-12-03');
      expect(from('2026-12-04T04:00', { dayStartHour: 4 })).toBe('2026-12-04');
      expect(from('2027-01-01T01:00', { dayStartHour: 4 })).toBe('2026-12-31');
    });

    it('日付だけの文字列には dayStartHour は効かない', () => {
      expect(from('2026-12-04', { dayStartHour: 4 })).toBe('2026-12-04');
    });

    it('Z 付きは timeZone が無ければ RangeError', () => {
      expect(() => from('2026-12-02T15:00:00.000Z')).toThrow(
        '"2026-12-02T15:00:00.000Z" is a UTC time (Z). Pass { timeZone } to read it as the wall-clock time of a place.',
      );
    });

    it('Z 付きは timeZone の場所の日付にする', () => {
      // 日本で new Date(2026, 11, 3).toISOString() とした値
      const value = '2026-12-02T15:00:00.000Z';
      expect(from(value, { timeZone: 'Asia/Tokyo' })).toBe('2026-12-03');
      expect(from(value, { timeZone: 'UTC' })).toBe('2026-12-02');
      expect(from(value, { timeZone: 'America/New_York' })).toBe('2026-12-02');
    });

    it("timeZone: 'local' は実行している環境のローカルで読む（テストは Asia/Tokyo）", () => {
      expect(from('2026-12-02T15:00:00Z', { timeZone: 'local' })).toBe(
        '2026-12-03',
      );
    });

    it('オフセット付きは timeZone も offset も無ければ RangeError', () => {
      expect(() => from('2026-12-03T20:30:00+09:00')).toThrow(
        `"2026-12-03T20:30:00+09:00" has a UTC offset (+09:00). Pass { timeZone } to read it as the wall-clock time of a place, or { offset: 'ignore' } to read the written time as is.`,
      );
    });

    it('オフセット付きは timeZone の場所の日付にする', () => {
      expect(from('2026-12-03T20:30:00+09:00', { timeZone: 'UTC' })).toBe(
        '2026-12-03',
      );
      expect(from('2026-12-03T08:30:00+09:00', { timeZone: 'UTC' })).toBe(
        '2026-12-02',
      );
      expect(
        from('2026-12-02T20:00:00-05:00', { timeZone: 'Asia/Tokyo' }),
      ).toBe('2026-12-03');
    });

    it("offset: 'ignore' はオフセットを捨て、書かれた時刻のまま読む（timeZone より優先する）", () => {
      expect(
        from('2026-12-03T08:30:00+09:00', {
          offset: 'ignore',
          timeZone: 'UTC',
        }),
      ).toBe('2026-12-03');
    });

    it('タイムゾーンの無い文字列は、timeZone を指定してもそのまま読む', () => {
      expect(from('2026-12-03T01:00', { timeZone: 'UTC' })).toBe('2026-12-03');
    });

    it('timeZone で読んだあとに dayStartHour を考える', () => {
      // 東京では 2026-12-04T02:00
      expect(
        from('2026-12-03T17:00:00Z', {
          timeZone: 'Asia/Tokyo',
          dayStartHour: 4,
        }),
      ).toBe('2026-12-03');
    });

    it.each([
      ['年月', '2026-12'],
      ['実在しない日', '2026-02-29'],
      ['実在しない時刻', '2026-12-03T24:00'],
      ['うるう秒', '2026-12-31T23:59:60'],
      ['区切りの無い形', '20261203'],
      ['拡張した年', '+002026-12-03'],
      ['暦の注記付き', '2026-12-03[u-ca=japanese]'],
      ['表示用の形', '2026/12/03'],
      ['0 年', '0000-12-03'],
      ['正しくないオフセット', '2026-12-03T20:30:00+24:00'],
      ['日付だけにオフセット', '2026-12-03+09:00'],
    ])('%sは RangeError（%s）', (_, value) => {
      expect(() => from(value)).toThrow(RangeError);
    });

    it('エラーのメッセージに、値と期待する形を含める', () => {
      expect(() => from('2026-02-30')).toThrow(
        'Invalid CalendarDate: "2026-02-30". Expected "YYYY-MM-DD" (years 0001-9999).',
      );
    });

    it('timeZone で読んで 0001〜9999 年を外れたら RangeError', () => {
      expect(() =>
        from('9999-12-31T20:00:00Z', { timeZone: 'Asia/Tokyo' }),
      ).toThrow('The resulting CalendarDate is out of range.');
    });

    it('dayStartHour で 0001年1月1日より前になったら RangeError', () => {
      expect(() => from('0001-01-01T01:00', { dayStartHour: 4 })).toThrow(
        RangeError,
      );
    });

    it('正しくないオプションは RangeError', () => {
      expect(() => from('2026-12-03', { dayStartHour: 24 })).toThrow(
        'Invalid dayStartHour: 24. Expected an integer from 0 to 23.',
      );
      expect(() => from('2026-12-03', { dayStartHour: 1.5 })).toThrow(
        RangeError,
      );
      expect(() =>
        from('2026-12-03', { offset: 'use' as unknown as 'ignore' }),
      ).toThrow(RangeError);
      expect(() =>
        from('2026-12-03T00:00Z', { timeZone: 'Not/AZone' }),
      ).toThrow(RangeError);
    });
  });

  describe('オブジェクト', () => {
    it('{ year, month, day } を日付にする', () => {
      expect(from({ year: 2026, month: 12, day: 3 })).toBe('2026-12-03');
      expect(from({ year: 1, month: 1, day: 1 })).toBe('0001-01-01');
    });

    it('Temporal の PlainDate（ISO の暦）をそのまま渡せる', () => {
      expect(from(Temporal.PlainDate.from('2026-12-03'))).toBe('2026-12-03');
    });

    it('ISO 以外の暦の Temporal のオブジェクトは RangeError', () => {
      const date = Temporal.PlainDate.from('2026-12-03').withCalendar('hebrew');
      expect(() => from(date)).toThrow(RangeError);
    });

    it('実在しない日付・範囲の外の年・数でない値は RangeError', () => {
      expect(() => from({ year: 2026, month: 2, day: 29 })).toThrow(RangeError);
      expect(() => from({ year: 0, month: 1, day: 1 })).toThrow(RangeError);
      expect(() => from({ year: 2026, month: 12, day: 3.5 })).toThrow(
        RangeError,
      );
      expect(() =>
        from({ year: '2026', month: 12, day: 3 } as unknown as {
          year: number;
          month: number;
          day: number;
        }),
      ).toThrow(RangeError);
    });

    it('文字列でもオブジェクトでもない値は RangeError', () => {
      expect(() => from(null as unknown as string)).toThrow(RangeError);
      expect(() => from(20261203 as unknown as string)).toThrow(RangeError);
    });
  });
});
