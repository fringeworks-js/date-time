import from from './from';

describe('from', () => {
  it('1〜9999 の整数はそのまま返す', () => {
    expect(from(2026)).toBe(2026);
  });

  it('4桁の文字列を年にする', () => {
    expect(from('2026')).toBe(2026);
    expect(from('0001')).toBe(1);
  });

  it('年月・日付・日時の文字列は年の部分を取る', () => {
    expect(from('2026-12')).toBe(2026);
    expect(from('2026-12-31')).toBe(2026);
    expect(from('2026-12-31T23:59:59')).toBe(2026);
  });

  it('Z 付きは timeZone が必須で、その場所の年になる', () => {
    expect(() => from('2026-12-31T20:00:00Z')).toThrow(RangeError);
    expect(from('2026-12-31T20:00:00Z', { timeZone: 'Asia/Tokyo' })).toBe(2027);
  });

  it('dayStartHour を指定すると、元日の区切りより前は前の年', () => {
    expect(from('2027-01-01T03:00', { dayStartHour: 4 })).toBe(2026);
  });

  it.each([
    ['2桁の年', '26'],
    ['拡張した年', '+002026'],
    ['0 年', '0000'],
    ['範囲の外の数', 0],
    ['整数でない数', 2026.5],
  ])('%sは RangeError（%s）', (_, value) => {
    expect(() => from(value)).toThrow(RangeError);
  });

  it('数でも文字列でもない値は RangeError', () => {
    expect(() => from(null as unknown as number)).toThrow(RangeError);
  });
});
