import isValid from './isValid';

describe('isValid', () => {
  it('どこかの年に実在する月日は true（2月29日も）', () => {
    expect(isValid('12-03')).toBe(true);
    expect(isValid('02-29')).toBe(true);
  });

  it.each(['04-31', '02-30', '13-01', '00-10', '--12-03', '1203', 1203])(
    '%s は false',
    (value) => {
      expect(isValid(value)).toBe(false);
    },
  );
});
