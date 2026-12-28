import { DURATION } from './_duration';
import { createInvalidValueError } from './_errors';

/**
 * 長さ（安全な整数）を確かめる
 * @param value 値
 */
export function assertDuration(value: unknown): asserts value is number {
  if (typeof value !== 'number' || !Number.isSafeInteger(value)) {
    throw createInvalidValueError(
      DURATION,
      value,
      'an integer of milliseconds',
    );
  }
}
