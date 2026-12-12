import type { ExtendedTime } from '../types';
import getSecond from './getSecond';

describe('getSecond', () => {
  it('秒の数', () => {
    expect(getSecond('25:30:15' as ExtendedTime)).toBe(15);
  });
});
