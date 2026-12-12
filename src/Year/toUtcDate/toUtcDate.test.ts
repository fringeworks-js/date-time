import toUtcDate from './toUtcDate';

describe('toUtcDate', () => {
  it('1月1日の UTC の0時の Date にする', () => {
    expect(toUtcDate(2026).toISOString()).toBe('2026-01-01T00:00:00.000Z');
  });
});
