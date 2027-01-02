import from from './from';

describe('from', () => {
  it('文字列を秒まで揃える', () => {
    expect(from('25:30')).toBe('25:30:00');
    expect(from('47:59:59.9')).toBe('47:59:59');
    expect(from('09:00')).toBe('09:00:00');
  });

  it('{ hour, minute?, second? } を受け付ける', () => {
    expect(from({ hour: 26 })).toBe('26:00:00');
  });

  it.each(['48:00', '25:60', '2026-12-03T20:30', '25'])(
    'ほかの形・範囲の外は RangeError（%s）',
    (value) => {
      expect(() => from(value)).toThrow(
        `Invalid ExtendedTime: "${value}". Expected "HH:mm" or "HH:mm:ss" (00:00:00-47:59:59).`,
      );
    },
  );

  it('範囲の外のオブジェクトは RangeError', () => {
    expect(() => from({ hour: 48 })).toThrow(RangeError);
  });
});
