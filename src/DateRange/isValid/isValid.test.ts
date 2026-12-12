import isValid from './isValid';

describe('isValid', () => {
  it('両端が日付か null で、始まりが終わり以前なら true', () => {
    expect(isValid({ start: '2026-12-01', end: '2026-12-07' })).toBe(true);
    expect(isValid({ start: '2026-12-01', end: '2026-12-01' })).toBe(true);
    expect(isValid({ start: '2026-12-01', end: null })).toBe(true);
    expect(isValid({ start: null, end: null })).toBe(true);
  });

  it('逆の順・日付でない端・undefined の端・オブジェクトでない値は false', () => {
    expect(isValid({ start: '2026-12-07', end: '2026-12-01' })).toBe(false);
    expect(isValid({ start: '2026-02-30', end: null })).toBe(false);
    expect(isValid({ start: '2026-12-01' })).toBe(false);
    expect(isValid({ start: '2026-12-01T00:00:00', end: null })).toBe(false);
    expect(isValid('2026-12-01/2026-12-07')).toBe(false);
    expect(isValid(null)).toBe(false);
  });
});
