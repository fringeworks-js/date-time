import type { Time } from '../types';
import getSecond from './getSecond';

describe('getSecond', () => {
  it('秒の数', () => {
    expect(getSecond('20:30:15' as Time)).toBe(15);
  });
});
