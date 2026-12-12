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
 * 瞬間（`Date`）を、ある場所の壁時計の日時として読む
 * タイムゾーンの名前が正しくない場合は、`Intl` が `RangeError` を投げる
 * @param date 瞬間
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
      case 'year':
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
  return wallClock;
}

/**
 * UTC の壁時計の日時を、瞬間（`Date`）にする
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
