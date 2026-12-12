import { minuteRange } from '../../../test/timeRange';
import toExtended from './toExtended';

describe('toExtended', () => {
  it('終わりが始まりより後になるように24時を足す', () => {
    expect(toExtended(minuteRange(18 * 60, 2 * 60))).toEqual({
      start: '18:00:00',
      end: '26:00:00',
    });
    expect(toExtended(minuteRange(9 * 60, 17 * 60))).toEqual({
      start: '09:00:00',
      end: '17:00:00',
    });
    expect(toExtended(minuteRange(9 * 60, 9 * 60))).toEqual({
      start: '09:00:00',
      end: '33:00:00',
    });
    expect(toExtended(minuteRange(null, null))).toEqual({
      start: '00:00:00',
      end: '24:00:00',
    });
  });
});
