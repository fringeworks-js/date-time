import { assertDuration } from '../../_internal/_durationValue';
import { createInvalidOptionError } from '../../_internal/_errors';
import type { Duration } from '../types';
import type { Parts, ToPartsOptions } from './types';

/**
 * 長さを、週・日・時・分・秒に分ける
 * いちばん大きい単位はデフォルトで時（`{ hours: 160, minutes: 30, seconds: 0 }`）。0 の単位も含める。
 * 結果は `Intl.DurationFormat` の `format` にそのまま渡せる
 * @param duration 長さ（秒）
 * @param options いちばん大きい単位のオプション
 * @returns 単位に分けた長さ
 * @throws {RangeError} 長さ・オプションが正しくない場合
 */
export default function toParts(
  duration: Duration,
  options: ToPartsOptions = {},
): Parts {
  assertDuration(duration);
  const { largestUnit = 'hour' } = options;
  if (
    largestUnit !== 'hour' &&
    largestUnit !== 'day' &&
    largestUnit !== 'week'
  ) {
    throw createInvalidOptionError(
      'largestUnit',
      largestUnit,
      "'hour', 'day' or 'week'",
    );
  }
  const sign = duration < 0 ? -1 : 1;
  // -0 を作らない
  const signed = (value: number) => (value === 0 ? 0 : value * sign);
  let rest = Math.abs(duration);
  const parts: Partial<Parts> = {};
  if (largestUnit === 'week') {
    parts.weeks = signed(Math.floor(rest / 604_800));
    rest %= 604_800;
  }
  if (largestUnit !== 'hour') {
    parts.days = signed(Math.floor(rest / 86_400));
    rest %= 86_400;
  }
  parts.hours = signed(Math.floor(rest / 3600));
  parts.minutes = signed(Math.floor((rest % 3600) / 60));
  parts.seconds = signed(rest % 60);
  return parts as Parts;
}
