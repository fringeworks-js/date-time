import type { ExtendedTime } from '../types';
import getHour from './getHour';

describe('getHour', () => {
  it('時の数（24以上もある）', () => {
    expect(getHour('25:30:15' as ExtendedTime)).toBe(25);
  });
});
