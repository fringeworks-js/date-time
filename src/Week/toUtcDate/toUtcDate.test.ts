import type { Week } from '../types';
import toUtcDate from './toUtcDate';

describe('toUtcDate', () => {
  it('月曜の UTC の0時の Date にする', () => {
    expect(toUtcDate('2026-W53' as Week).toISOString()).toBe(
      '2026-12-28T00:00:00.000Z',
    );
  });
});
