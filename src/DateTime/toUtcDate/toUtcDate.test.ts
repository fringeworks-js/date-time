import type { DateTime } from '../types';
import toUtcDate from './toUtcDate';

describe('toUtcDate', () => {
  it('UTC の日時として Date にする', () => {
    expect(toUtcDate('2026-12-03T20:30:00' as DateTime).toISOString()).toBe(
      '2026-12-03T20:30:00.000Z',
    );
  });
});
