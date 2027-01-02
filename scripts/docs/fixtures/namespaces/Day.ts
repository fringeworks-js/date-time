import type { Brand, DayLike, NoExtraKeys } from './internal';
import type { RangeOptions, RoundOptions } from './options';

/**
 * 日
 */
export type Day = Brand<string, 'Day'>;

/**
 * 長さ
 */
export type Length = number;

/**
 * 加算する値
 */
export type LengthLike = { weeks?: number; days?: number };

/**
 * 単位
 */
export type Unit = 'year' | 'day' | 'hour';

/**
 * 合成したオプション
 */
export type MixedOptions = Omit<RoundOptions, 'unit'> &
  RangeOptions & {
    /**
     * 大きい単位も選べる単位
     */
    unit?: RoundOptions['unit'] | 'day';
  };

/**
 * 分ける単位のオプション
 */
export type PartsOptions<U extends Unit = 'day'> = {
  /**
   * 最大の単位
   */
  largestUnit?: U;
};

/**
 * 分けた結果
 */
export type Parts<U extends Unit = 'day'> = U extends 'year'
  ? YearParts
  : U extends 'day'
    ? DayParts
    : Pick<DayParts, 'hours'>;

type YearParts = {
  /**
   * 年数
   */
  years: number;
  days: number;
  hours: number;
};

type DayParts = {
  /**
   * 週数
   */
  weeks?: number;
  days: number;

  /**
   * 時間
   */
  hours: number;
};

/**
 * どちらかの形
 */
export type Fields = { week: number } | { day: number };

/** 加算する */
export function add<L extends LengthLike>(
  day: Day,
  length: NoExtraKeys<L, LengthLike>,
): Day {
  return length ? day : day;
}

/**
 * 差
 *
 * 詳細
 * @param start 開始
 * @param end 終了
 * @returns 長さ
 * @throws {RangeError} 範囲の外の場合
 */
export function between(start: Day, end: Day): Length;
export function between(start: Date, end: Date): Length;
export function between(start: unknown, end: unknown): Length {
  return start === end ? 0 : 1;
}

/** 含むか */
export function contains(values: readonly DayLike[], day?: Day): boolean {
  return values.some((value) => value === day);
}

/** 日か */
export function isDay(value: unknown): value is Day {
  return typeof value === 'string';
}

/** 一覧 */
export function list(options: MixedOptions): (Day | null)[][] {
  return options ? [] : [[]];
}

/** 範囲 */
export function range(options: Pick<RangeOptions, 'start'> = {}): [Day, Day] {
  return [options, options] as unknown as [Day, Day];
}

/** 分ける */
export function toParts<U extends Unit = 'day'>(
  length: Length,
  options?: PartsOptions<U>,
): Parts<U> {
  return { length, options } as unknown as Parts<U>;
}
