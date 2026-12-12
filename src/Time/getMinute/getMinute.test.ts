import type { Time } from '../types';
import getMinute from './getMinute';

describe('getMinute', () => {
  it('分の数', () => {
    expect(getMinute('20:30:15' as Time)).toBe(30);
  });
});
