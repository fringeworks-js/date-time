import list from './list';

describe('list', () => {
  it('デフォルトは日曜から', () => {
    expect(list()).toEqual([7, 1, 2, 3, 4, 5, 6]);
  });

  it('weekStartsOn から並べる', () => {
    expect(list({ weekStartsOn: 1 })).toEqual([1, 2, 3, 4, 5, 6, 7]);
    expect(list({ weekStartsOn: 6 })).toEqual([6, 7, 1, 2, 3, 4, 5]);
  });
});
