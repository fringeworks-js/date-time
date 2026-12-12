import type { Time } from '../src/Time/types';
import type { TimeRange } from '../src/TimeRange/types';

/**
 * テスト用: 分の数（0〜1439）か null から時刻の範囲を作る
 */
export function minuteRange(
  start: number | null,
  end: number | null,
): TimeRange {
  const toTime = (minutes: number | null) =>
    minutes === null
      ? null
      : (`${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}:00` as Time);
  return { start: toTime(start), end: toTime(end) };
}

/**
 * テスト用: 1日の中の分ごとに、範囲に入っているかを素朴に数える（毎日繰り返す時間帯として）
 */
export function naiveMinutes(range: TimeRange): boolean[] {
  const start =
    range.start === null
      ? 0
      : Number(range.start.slice(0, 2)) * 60 + Number(range.start.slice(3, 5));
  let length: number;
  if (range.end === null) {
    length = 1440 - start;
  } else {
    const end =
      Number(range.end.slice(0, 2)) * 60 + Number(range.end.slice(3, 5));
    length = end > start ? end - start : end + 1440 - start;
  }
  const minutes = Array.from({ length: 1440 }, () => false);
  for (let i = 0; i < length; i += 1) {
    minutes[(start + i) % 1440] = true;
  }
  return minutes;
}
