import from from './from';

describe('from', () => {
  it('1〜12 の整数はそのまま返す', () => {
    expect(from(12)).toBe(12);
  });

  it('0 は Date#getMonth() の誤りとして fromDate を案内する', () => {
    expect(() => from(0)).toThrow('Month.fromDate');
  });

  it.each([13, 1.5, -1])('範囲の外の数は RangeError（%s）', (value) => {
    expect(() => from(value)).toThrow(
      'Expected an integer from 1 (January) to 12 (December).',
    );
  });

  it('年月・日付・日時の文字列は月の部分を取る', () => {
    expect(from('2026-12')).toBe(12);
    expect(from('2026-12-03')).toBe(12);
    expect(from('2026-12-03T20:30')).toBe(12);
  });

  it('Z 付きは timeZone が必須で、その場所の月になる', () => {
    expect(() => from('2026-12-31T20:00:00Z')).toThrow(RangeError);
    expect(from('2026-12-31T20:00:00Z', { timeZone: 'Asia/Tokyo' })).toBe(1);
  });

  it('closingDay で何月分か、dayStartHour で1日の区切りを考える', () => {
    expect(from('2026-11-25', { closingDay: 20 })).toBe(12);
    expect(from('2026-12-01T03:00', { dayStartHour: 4 })).toBe(11);
  });

  it.each(['12', '--12', '2026/12'])(
    'ほかの形の文字列は RangeError（%s）',
    (value) => {
      expect(() => from(value)).toThrow(RangeError);
    },
  );

  it('数でも文字列でもない値は RangeError', () => {
    expect(() => from(null as unknown as number)).toThrow(RangeError);
  });
});
