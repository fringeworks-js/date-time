import type { Week } from '../types';
import toDate from './toDate';

describe('toDate', () => {
  it('月曜のローカルの0時の Date にする（テストは Asia/Tokyo）', () => {
    expect(toDate('2026-W53' as Week).toISOString()).toBe(
      '2026-12-27T15:00:00.000Z',
    );
  });
});
