import { Temporal } from 'temporal-polyfill';
import {
  createRandom,
  randomPlainDate,
  SAMPLE_COUNT,
} from '../../../test/random';
import from from './from';

describe('from', () => {
  it('1〜7 はそのまま、0 は日曜（7）', () => {
    expect(from(1)).toBe(1);
    expect(from(7)).toBe(7);
    expect(from(0)).toBe(7);
    expect(from(new Date(2026, 11, 6).getDay())).toBe(7);
  });

  it.each([8, -1, 1.5])('範囲の外の数は RangeError（%s）', (value) => {
    expect(() => from(value)).toThrow(RangeError);
  });

  it('日付・日時の文字列はその日の曜日', () => {
    expect(from('2026-12-03')).toBe(4);
    expect(from('2026-12-03T20:30')).toBe(4);
    expect(from('2026-12-04T03:00', { dayStartHour: 4 })).toBe(4);
  });

  it('Z 付きは timeZone が必須', () => {
    expect(() => from('2026-12-03T20:00:00Z')).toThrow(RangeError);
    expect(from('2026-12-03T20:00:00Z', { timeZone: 'Asia/Tokyo' })).toBe(5);
  });

  it('年月の文字列は RangeError', () => {
    expect(() => from('2026-12')).toThrow(RangeError);
  });

  it('Temporal の PlainDate などのオブジェクトを受け付け、Temporal の dayOfWeek と同じ', () => {
    const random = createRandom(501);
    for (let index = 0; index < SAMPLE_COUNT; index += 1) {
      const date = randomPlainDate(random);
      expect(from(date)).toBe(date.dayOfWeek);
    }
    expect(from(Temporal.PlainDateTime.from('2026-12-03T20:30'))).toBe(4);
  });

  it('実在しない日付・数でないプロパティは RangeError', () => {
    expect(() => from({ year: 2026, month: 2, day: 29 })).toThrow(
      'Expected an existing date (years 0001-9999).',
    );
    expect(() => from({ year: 2026, month: 2 } as never)).toThrow(RangeError);
  });
});
