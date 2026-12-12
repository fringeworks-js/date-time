import { minuteRange } from '../../../test/timeRange';
import equals from './equals';

describe('equals', () => {
  it('値どうしが同じか（終日の書き方の違いは区別する）', () => {
    expect(equals(minuteRange(540, 1020), minuteRange(540, 1020))).toBe(true);
    expect(equals(minuteRange(0, 0), minuteRange(null, null))).toBe(false);
  });
});
