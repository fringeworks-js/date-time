import isValid from './isValid';

describe('isValid', () => {
  it.each(['2026-12', '0001-01', '9999-12'])(
    '持つ形の正しい年月は true（%s）',
    (value) => {
      expect(isValid(value)).toBe(true);
    },
  );

  it.each([
    ['0 月', '2026-00'],
    ['13 月', '2026-13'],
    ['0 年', '0000-12'],
    ['日付', '2026-12-03'],
    ['桁の足りない形', '2026-1'],
    ['区切りの無い形', '202612'],
    ['表示用の形', '2026/12'],
  ])('%sは false（%s）', (_, value) => {
    expect(isValid(value)).toBe(false);
  });

  it('文字列でない値は false', () => {
    expect(isValid(202612)).toBe(false);
    expect(isValid(null)).toBe(false);
  });
});
