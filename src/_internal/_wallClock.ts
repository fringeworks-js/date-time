/**
 * 壁時計の日時（1秒より細かい値は持たない）
 */
export type WallClock = {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  second: number;
};

/**
 * 実行している環境のローカルを表すタイムゾーンの値
 */
export const LOCAL_TIME_ZONE = 'local';

/**
 * タイムゾーンごとのフォーマッター
 */
const formatters = new Map<string, Intl.DateTimeFormat>();

/**
 * 壁時計の日時を読むためのフォーマッター
 * 1582年より前も先発グレゴリオ暦で読むように、暦は ISO にする
 * @param timeZone IANA のタイムゾーンの名前
 */
function _getFormatter(timeZone: string): Intl.DateTimeFormat {
  let formatter = formatters.get(timeZone);
  if (!formatter) {
    formatter = new Intl.DateTimeFormat('en-US', {
      timeZone,
      calendar: 'iso8601',
      numberingSystem: 'latn',
      hourCycle: 'h23',
      year: 'numeric',
      month: 'numeric',
      day: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
      second: 'numeric',
    });
    formatters.set(timeZone, formatter);
  }
  return formatter;
}

/**
 * タイムスタンプ（`Date`）を、ある場所の壁時計の日時として読む
 * タイムゾーンの名前が正しくない場合は、`Intl` が `RangeError` を投げる
 * @param date タイムスタンプ
 * @param timeZone IANA のタイムゾーンの名前か `'local'`
 */
export function getWallClock(date: Date, timeZone: string): WallClock {
  if (timeZone === LOCAL_TIME_ZONE) {
    return {
      year: date.getFullYear(),
      month: date.getMonth() + 1,
      day: date.getDate(),
      hour: date.getHours(),
      minute: date.getMinutes(),
      second: date.getSeconds(),
    };
  }
  const wallClock: WallClock = {
    year: 0,
    month: 0,
    day: 0,
    hour: 0,
    minute: 0,
    second: 0,
  };
  for (const part of _getFormatter(timeZone).formatToParts(date)) {
    switch (part.type) {
      case 'month':
      case 'day':
      case 'hour':
      case 'minute':
      case 'second': {
        wallClock[part.type] = Number(part.value);
        break;
      }
      default: {
        break;
      }
    }
  }
  // Intl は紀元前の年を紀元の無い数（0年は 1）で書くので、年は UTC の年から求める。
  // その場所の壁時計と UTC のずれは1日より小さいので、年がずれるのは年末年始だけ
  const utcYear = date.getUTCFullYear();
  const utcMonth = date.getUTCMonth() + 1;
  if (wallClock.month === 12 && utcMonth === 1) {
    wallClock.year = utcYear - 1;
  } else if (wallClock.month === 1 && utcMonth === 12) {
    wallClock.year = utcYear + 1;
  } else {
    wallClock.year = utcYear;
  }
  return wallClock;
}

/**
 * UTC の壁時計の日時を、タイムスタンプ（`Date`）にする
 * `Date.UTC` は 0〜99 年を 1900 年代として読むので、`setUTCFullYear` で年を入れる
 * @param wallClock UTC の壁時計の日時
 * @param offsetMinutes 壁時計の日時の UTC からのずれ（分）。`+09:00` なら 540
 */
export function toInstant(wallClock: WallClock, offsetMinutes = 0): Date {
  const date = new Date(0);
  date.setUTCFullYear(wallClock.year, wallClock.month - 1, wallClock.day);
  date.setUTCHours(
    wallClock.hour,
    wallClock.minute - offsetMinutes,
    wallClock.second,
    0,
  );
  return date;
}

/**
 * 1日のミリ秒
 */
const DAY_MILLISECONDS = 86_400_000;

/**
 * 壁時計の日時を、UTC として読んだときのエポックからのミリ秒
 */
function _toUtcMilliseconds(wallClock: WallClock): number {
  return toInstant(wallClock).getTime();
}

/**
 * あるタイムスタンプの、その場所の UTC からのずれ（ミリ秒）
 */
function _getOffsetMilliseconds(epochMilliseconds: number, timeZone: string) {
  const wallClock = getWallClock(new Date(epochMilliseconds), timeZone);
  // 壁時計は秒までなので、タイムスタンプのミリ秒を除いて比べる
  const truncated =
    epochMilliseconds - (((epochMilliseconds % 1000) + 1000) % 1000);
  return _toUtcMilliseconds(wallClock) - truncated;
}

/**
 * 2つの壁時計の日時が同じか
 */
function _isSameWallClock(a: WallClock, b: WallClock): boolean {
  return (
    a.year === b.year &&
    a.month === b.month &&
    a.day === b.day &&
    a.hour === b.hour &&
    a.minute === b.minute &&
    a.second === b.second
  );
}

/**
 * ある場所の壁時計の日時を、タイムスタンプ（`Date`）にする
 * 夏時間で時計が重なる時刻は早い方、時計が飛ぶ時刻は飛ぶ前のずれで読んで後ろへずらす
 * （Temporal の `disambiguation: 'compatible'` と同じ。ニューヨークの `02:30` は `03:30`）
 * @param wallClock 壁時計の日時
 * @param timeZone IANA のタイムゾーンの名前か `'local'`
 * @param millisecond ミリ秒
 */
export function fromWallClock(
  wallClock: WallClock,
  timeZone: string,
  millisecond = 0,
): Date {
  if (timeZone === LOCAL_TIME_ZONE) {
    // ローカルの Date も、重なる時刻は早い方、飛ぶ時刻は後ろへずらす
    const date = new Date(2000, 0, 1);
    date.setFullYear(wallClock.year, wallClock.month - 1, wallClock.day);
    date.setHours(
      wallClock.hour,
      wallClock.minute,
      wallClock.second,
      millisecond,
    );
    return date;
  }
  const utc = _toUtcMilliseconds(wallClock);
  const offsetBefore = _getOffsetMilliseconds(utc - DAY_MILLISECONDS, timeZone);
  const offsetAfter = _getOffsetMilliseconds(utc + DAY_MILLISECONDS, timeZone);
  const candidates = [utc - offsetBefore, utc - offsetAfter].filter(
    (candidate) =>
      _isSameWallClock(getWallClock(new Date(candidate), timeZone), wallClock),
  );
  const epochMilliseconds =
    candidates.length > 0 ? Math.min(...candidates) : utc - offsetBefore;
  return new Date(epochMilliseconds + millisecond);
}
