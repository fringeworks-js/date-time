import from from './from';

describe('from', () => {
  it('数と4桁の文字列は、年度の数としてそのまま返す', () => {
    expect(from(2026)).toBe(2026);
    expect(from('2026')).toBe(2026);
  });

  it('年月・日付・日時はどの年度かを返す（デフォルトは4月始まり・始まりの年で呼ぶ）', () => {
    expect(from('2026-03-15')).toBe(2025);
    expect(from('2026-04-01')).toBe(2026);
    expect(from('2027-03')).toBe(2026);
    expect(from('2026-04-01T00:00')).toBe(2026);
  });

  it('naming: endYear は終わりの年で呼ぶ', () => {
    expect(from('2026-04', { naming: 'endYear' })).toBe(2027);
    // 米国の FY2027 は 2026年10月始まり
    expect(from('2026-10-01', { startMonth: 10, naming: 'endYear' })).toBe(
      2027,
    );
  });

  it('startMonth: 1 は暦の年と同じ（naming によらない）', () => {
    expect(from('2026-12', { startMonth: 1 })).toBe(2026);
    expect(from('2026-12', { startMonth: 1, naming: 'endYear' })).toBe(2026);
  });

  it('closingDay で何月分かを決めてから年度を出す', () => {
    // 3月25日は、20日締めでは4月分なので2026年度
    expect(from('2026-03-25', { closingDay: 20 })).toBe(2026);
    expect(from('2026-03-20', { closingDay: 20 })).toBe(2025);
  });

  it('dayStartHour・timeZone も考える', () => {
    expect(from('2026-04-01T03:00', { dayStartHour: 4 })).toBe(2025);
    expect(from('2026-03-31T16:00:00Z', { timeZone: 'Asia/Tokyo' })).toBe(2026);
  });

  it('正しくない値・オプションは RangeError', () => {
    expect(() => from(0)).toThrow(RangeError);
    expect(() => from('26')).toThrow(RangeError);
    expect(() => from('0000')).toThrow(RangeError);
    expect(() => from('2026', { startMonth: 13 as 12 })).toThrow(
      'Invalid startMonth: 13. Expected an integer from 1 to 12.',
    );
    expect(() =>
      from('2026', { naming: 'start' as unknown as 'startYear' }),
    ).toThrow(RangeError);
    expect(() => from(null as unknown as number)).toThrow(RangeError);
  });

  it('年度が 1〜9999 を外れたら RangeError', () => {
    expect(() => from('0001-03')).toThrow(
      'The resulting FiscalYear is out of range.',
    );
    expect(() => from('9999-04', { naming: 'endYear' })).toThrow(RangeError);
  });
});
