import { isValidExtendedTimeParts } from '../../_internal/_extendedTime';
import { readRangeInput, TIME_RANGE } from '../../_internal/_range';
import { readTimeString, wrapToTime } from '../../_internal/_time';
import timeFrom from '../../Time/from/from';
import type { FromOptions, Fields as TimeFields } from '../../Time/from/types';
import type { Time } from '../../Time/types';
import type { TimeRange } from '../types';
import type { Fields } from './types';

/**
 * 期待する形の説明（エラーのメッセージに使う）
 */
const EXPECTED = '{ start, end }';

/**
 * 端を読む。24時〜47時台の文字列は24時間で折り返す
 */
function _readSide(side: unknown, options: FromOptions): Time | null {
  if (side === null) {
    return null;
  }
  if (typeof side === 'string') {
    const parts = readTimeString(side);
    if (parts && parts.hour >= 24 && isValidExtendedTimeParts(parts)) {
      return wrapToTime(parts.hour * 3600 + parts.minute * 60 + parts.second);
    }
  }
  return timeFrom(side as string | TimeFields, options);
}

/**
 * オブジェクトを検証し、時刻の範囲に変換する
 *
 * `start`・`end` には、`Time.from` が受け付ける値（`'20:30'`・日時の文字列・Temporal の `PlainTime` など）と、24時を超える時刻の文字列を渡すことができる（`{ start: '18:00', end: '26:00' }` は `{ start: '18:00:00', end: '02:00:00' }`）。
 * `null`・`undefined`・省略は、開始または終了がないものとして扱う。終了が開始以前でもよい（日付をまたぐ）。
 * @param value `{ start, end }`
 * @param options 文字列を読み取るときのオプション（`Time.from` と同じ）
 * @returns 時刻の範囲
 * @throws {RangeError} 時刻の範囲に変換できない場合
 */
export default function from(
  value: Fields,
  options: FromOptions = {},
): TimeRange {
  const input = readRangeInput(value, TIME_RANGE, EXPECTED, false);
  return {
    start: _readSide(input.start, options),
    end: _readSide(input.end, options),
  };
}
