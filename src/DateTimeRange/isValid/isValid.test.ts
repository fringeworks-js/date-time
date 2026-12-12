import isValid from './isValid';

describe('isValid', () => {
  it('両端が日時か null で、始まりが終わり以前なら true', () => {
    expect(
      isValid({ start: '2026-12-03T20:00:00', end: '2026-12-04T06:00:00' }),
    ).toBe(true);
    expect(
      isValid({ start: '2026-12-03T20:00:00', end: '2026-12-03T20:00:00' }),
    ).toBe(true);
    expect(isValid({ start: null, end: '2026-12-04T06:00:00' })).toBe(true);
    expect(
      isValid({ start: '2026-12-04T06:00:00', end: '2026-12-03T20:00:00' }),
    ).toBe(false);
    expect(isValid({ start: '2026-12-03', end: null })).toBe(false);
  });
});
