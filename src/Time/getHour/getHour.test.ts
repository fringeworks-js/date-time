import type { Time } from '../types';
import getHour from './getHour';

describe('getHour', () => {
  it('時の数', () => {
    expect(getHour('20:30:15' as Time)).toBe(20);
  });
});
