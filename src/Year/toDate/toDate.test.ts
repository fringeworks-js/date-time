import toDate from './toDate';

describe('toDate', () => {
  it('1月1日のローカルの0時の Date にする（テストは Asia/Tokyo）', () => {
    expect(toDate(2026).toISOString()).toBe('2025-12-31T15:00:00.000Z');
    expect(toDate(50).getFullYear()).toBe(50);
  });

  it('1〜9999 の整数でない年は RangeError', () => {
    expect(() => toDate(0)).toThrow(
      'Invalid Year: 0. Expected an integer from 1 to 9999.',
    );
  });
});
