import getRange from './getRange';

describe('getRange', () => {
  it('1月1日〜12月31日', () => {
    expect(getRange(2026)).toEqual({ start: '2026-01-01', end: '2026-12-31' });
  });
});
