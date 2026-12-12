import type { Time } from '../../Time/types';
import fromTime from './fromTime';

describe('fromTime', () => {
  it('区切りより前の時刻は24時を足す', () => {
    expect(fromTime('01:30:00' as Time, { dayStartHour: 5 })).toBe('25:30:00');
    expect(fromTime('04:59:59' as Time, { dayStartHour: 5 })).toBe('28:59:59');
    expect(fromTime('05:00:00' as Time, { dayStartHour: 5 })).toBe('05:00:00');
  });

  it('デフォルトは区切りなしで、そのまま', () => {
    expect(fromTime('01:30:00' as Time)).toBe('01:30:00');
  });

  it('正しくない dayStartHour は RangeError', () => {
    expect(() => fromTime('01:30:00' as Time, { dayStartHour: 24 })).toThrow(
      RangeError,
    );
  });
});
