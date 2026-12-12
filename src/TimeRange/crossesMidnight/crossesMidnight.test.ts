import { minuteRange } from '../../../test/timeRange';
import crossesMidnight from './crossesMidnight';

describe('crossesMidnight', () => {
  it('24時を超えて続くか', () => {
    expect(crossesMidnight(minuteRange(22 * 60, 2 * 60))).toBe(true);
    expect(crossesMidnight(minuteRange(9 * 60, 9 * 60))).toBe(true);
    expect(crossesMidnight(minuteRange(9 * 60, 0))).toBe(false);
    expect(crossesMidnight(minuteRange(9 * 60, 17 * 60))).toBe(false);
    expect(crossesMidnight(minuteRange(0, 0))).toBe(false);
    expect(crossesMidnight(minuteRange(22 * 60, null))).toBe(false);
    expect(crossesMidnight(minuteRange(null, null))).toBe(false);
  });
});
