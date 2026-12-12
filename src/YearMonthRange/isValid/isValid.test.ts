import isValid from './isValid';

describe('isValid', () => {
  it('両端が年月か null で、始まりが終わり以前なら true', () => {
    expect(isValid({ start: '2026-04', end: '2027-03' })).toBe(true);
    expect(isValid({ start: null, end: '2027-03' })).toBe(true);
    expect(isValid({ start: '2027-03', end: '2026-04' })).toBe(false);
    expect(isValid({ start: '2026-13', end: null })).toBe(false);
    expect(isValid({ end: '2026-04' })).toBe(false);
  });
});
