import type { FiscalQuarter } from '../types';
import getQuarter from './getQuarter';

describe('getQuarter', () => {
  it('何番目の四半期かを返す', () => {
    expect(getQuarter('2026-Q3' as FiscalQuarter)).toBe(3);
  });
});
