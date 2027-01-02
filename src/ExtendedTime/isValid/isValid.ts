import { isExtendedTime } from '../../_internal/_extendedTime';
import type { ExtendedTime } from '../types';

/**
 * 値が `'HH:mm:ss'` 形式の、00:00:00〜47:59:59 の時刻かどうか
 * @param value 判定する値
 * @returns 24時を超える時刻なら `true`
 */
export default function isValid(value: unknown): value is ExtendedTime {
  return isExtendedTime(value);
}
