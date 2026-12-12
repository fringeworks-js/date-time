import isValid from './isValid';

describe('isValid', () => {
  it('両端が時刻か null なら true（逆の順も日をまたぐ範囲として true）', () => {
    expect(isValid({ start: '09:00:00', end: '17:00:00' })).toBe(true);
    expect(isValid({ start: '22:00:00', end: '02:00:00' })).toBe(true);
    expect(isValid({ start: null, end: null })).toBe(true);
  });

  it('時刻でない端・省略した端は false', () => {
    expect(isValid({ start: '24:00:00', end: null })).toBe(false);
    expect(isValid({ start: '09:00', end: null })).toBe(false);
    expect(isValid({ start: '09:00:00' })).toBe(false);
    expect(isValid('09:00:00/17:00:00')).toBe(false);
  });
});
