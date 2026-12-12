import type { ExtendedTime } from '../types';
import getMinute from './getMinute';

describe('getMinute', () => {
  it('分の数', () => {
    expect(getMinute('25:30:15' as ExtendedTime)).toBe(30);
  });
});
