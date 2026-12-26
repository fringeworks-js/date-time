import { assertDuration } from '../../_internal/_durationValue';
import { createInvalidOptionError } from '../../_internal/_errors';
import type { Duration } from '../types';
import type { LargestUnit, Parts, ToPartsOptions } from './types';

/**
 * 単位の大きい順の一覧（部分の名前とミリ秒の数）
 */
const UNITS = [
  { unit: 'week', key: 'weeks', milliseconds: 604_800_000 },
  { unit: 'day', key: 'days', milliseconds: 86_400_000 },
  { unit: 'hour', key: 'hours', milliseconds: 3_600_000 },
  { unit: 'minute', key: 'minutes', milliseconds: 60_000 },
  { unit: 'second', key: 'seconds', milliseconds: 1000 },
  { unit: 'millisecond', key: 'milliseconds', milliseconds: 1 },
] as const;

/**
 * 長さを、週・日・時・分・秒・ミリ秒に分ける
 * いちばん大きい単位はデフォルトで時（`{ hours: 160, minutes: 30, seconds: 0, milliseconds: 0 }`）。0 の単位も含める。
 * 競技の計時・上映時間のように時へ繰り上げない長さは、`largestUnit: 'minute'` で分ける。
 * 結果は `Intl.DurationFormat` の `format` にそのまま渡せる
 * @param duration 長さ（ミリ秒）
 * @param options いちばん大きい単位のオプション
 * @returns 単位に分けた長さ
 * @throws {RangeError} 長さ・オプションが正しくない場合
 */
export default function toParts<U extends LargestUnit = 'hour'>(
  duration: Duration,
  options: ToPartsOptions<U> = {},
): Parts<U> {
  assertDuration(duration);
  const { largestUnit = 'hour' } = options;
  const first = UNITS.findIndex(({ unit }) => unit === largestUnit);
  if (first < 0) {
    throw createInvalidOptionError(
      'largestUnit',
      largestUnit,
      "'millisecond', 'second', 'minute', 'hour', 'day' or 'week'",
    );
  }
  const sign = duration < 0 ? -1 : 1;
  // -0 を作らない
  const signed = (value: number) => (value === 0 ? 0 : value * sign);
  let rest = Math.abs(duration);
  const parts: Partial<Parts> = {};
  for (const { key, milliseconds } of UNITS.slice(first)) {
    parts[key] = signed(Math.floor(rest / milliseconds));
    rest %= milliseconds;
  }
  return parts as Parts<U>;
}
