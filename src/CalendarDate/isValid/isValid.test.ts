import isValid from './isValid';

describe('isValid', () => {
  it.each(['2026-12-03', '2024-02-29', '0001-01-01', '9999-12-31'])(
    '持つ形の実在する日付は true（%s）',
    (value) => {
      expect(isValid(value)).toBe(true);
    },
  );

  it.each([
    ['実在しない日', '2026-02-29'],
    ['実在しない月', '2026-13-01'],
    ['0 年', '0000-01-01'],
    ['時刻付き', '2026-12-03T00:00'],
    ['年月', '2026-12'],
    ['区切りの無い形', '20261203'],
    ['拡張した年', '+002026-12-03'],
    ['表示用の形', '2026/12/03'],
    ['桁の足りない形', '2026-1-3'],
    ['前後の空白', ' 2026-12-03'],
    ['空文字', ''],
  ])('%sは false（%s）', (_, value) => {
    expect(isValid(value)).toBe(false);
  });

  it('文字列でない値は false', () => {
    expect(isValid(null)).toBe(false);
    expect(isValid(undefined)).toBe(false);
    expect(isValid(20261203)).toBe(false);
    expect(isValid(new Date())).toBe(false);
  });
});
