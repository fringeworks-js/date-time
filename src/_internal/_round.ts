import type { RoundOptions as DurationRoundOptions } from '../Duration/round/types';
import type { RoundOptions, RoundingMode } from '../types';
import { createInvalidOptionError } from './_errors';

/**
 * 丸める単位の表。単位ごとの大きさと、丸めの間隔の上限（上の単位の大きさ。`1` なら、丸めの間隔は `1` だけ）
 */
type RoundUnits = Readonly<Record<string, { size: number; maximum: number }>>;

/**
 * 時刻・日時を丸める単位（大きさは秒の数）
 */
const TIME_UNITS: RoundUnits = {
  hour: { size: 3600, maximum: 24 },
  minute: { size: 60, maximum: 60 },
  second: { size: 1, maximum: 60 },
};

/**
 * 長さを丸める単位（大きさはミリ秒の数）
 */
const DURATION_UNITS: RoundUnits = {
  hour: { size: 3_600_000, maximum: 24 },
  minute: { size: 60_000, maximum: 60 },
  second: { size: 1000, maximum: 60 },
  millisecond: { size: 1, maximum: 1000 },
  day: { size: 86_400_000, maximum: 1 },
  week: { size: 604_800_000, maximum: 1 },
  // 年・月は長さが決まらないので、大きさは使わない（`roundToYearMonth` で丸める）
  month: { size: 1, maximum: 1 },
  year: { size: 1, maximum: 1 },
};

/**
 * 丸め方の名前
 */
const ROUNDING_MODES: readonly RoundingMode[] = [
  'trunc',
  'expand',
  'floor',
  'ceil',
  'halfExpand',
  'halfEven',
];

/**
 * 確かめた丸めのオプション
 */
type ValidatedRoundOptions = {
  /**
   * 丸めの間隔の大きさ
   */
  step: number;

  /**
   * 上の単位の大きさ
   */
  parent: number;
  mode: RoundingMode;
};

/**
 * 時刻・日時の丸めのオプションを確かめ、丸めの間隔の秒の数・上の単位の秒の数・丸め方を返す
 * 丸めの間隔は上の単位の始まりから数える（halfEven の偶数も、上の単位の中で数える。Temporal と同じ）
 * @param options 丸めのオプション
 */
export function validateRoundOptions(
  options: RoundOptions,
): ValidatedRoundOptions {
  return _validate(options, TIME_UNITS, "'hour', 'minute' or 'second'");
}

/**
 * 長さの丸めのオプションを確かめ、丸めの間隔のミリ秒の数・上の単位のミリ秒の数・丸め方を返す
 * @param options 丸めのオプション
 */
export function validateDurationRoundOptions(
  options: DurationRoundOptions,
): ValidatedRoundOptions {
  return _validate(
    options,
    DURATION_UNITS,
    "'year', 'month', 'week', 'day', 'hour', 'minute', 'second' or 'millisecond'",
  );
}

/**
 * 丸めのオプションを、単位の表で確かめる
 * @param options 丸めのオプション
 * @param units 単位の表
 * @param expectedUnits 単位の名前の説明（エラーのメッセージに使う）
 */
function _validate(
  options: DurationRoundOptions,
  units: RoundUnits,
  expectedUnits: string,
): ValidatedRoundOptions {
  if (typeof options !== 'object' || options === null) {
    throw createInvalidOptionError(
      'options',
      options,
      '{ unit, increment?, mode? }',
    );
  }
  const { unit, increment = 1, mode = 'halfExpand' } = options;
  const definition = Object.prototype.hasOwnProperty.call(units, unit)
    ? units[unit]
    : undefined;
  if (!definition) {
    throw createInvalidOptionError('unit', unit, expectedUnits);
  }
  const { size, maximum } = definition;
  if (maximum === 1) {
    if (increment !== 1) {
      throw createInvalidOptionError('increment', increment, `1 for '${unit}'`);
    }
  } else if (
    !Number.isInteger(increment) ||
    increment < 1 ||
    increment >= maximum ||
    maximum % increment !== 0
  ) {
    throw createInvalidOptionError(
      'increment',
      increment,
      `an integer that divides ${String(maximum)} and is less than it`,
    );
  }
  validateRoundingMode('mode', mode);
  return { step: size * increment, parent: size * maximum, mode };
}

/**
 * 丸め方の名前を確かめる
 * @param name オプションの名前
 * @param mode 丸め方
 */
export function validateRoundingMode(name: string, mode: RoundingMode): void {
  if (!ROUNDING_MODES.includes(mode)) {
    throw createInvalidOptionError(
      name,
      mode,
      ROUNDING_MODES.map((item) => `'${item}'`).join(', '),
    );
  }
}

/**
 * 区切りの間にある値（0 以上）を、次の区切りへ切り上げるか
 * @param remainder 前の区切りからの距離
 * @param step 前の区切りから次の区切りまでの距離
 * @param quotient 前の区切りの番号（`halfEven` の偶数を見る）
 * @param mode 丸め方
 */
export function isRoundedUp(
  remainder: number,
  step: number,
  quotient: number,
  mode: RoundingMode,
): boolean {
  switch (mode) {
    case 'trunc':
    case 'floor': {
      return false;
    }
    case 'expand':
    case 'ceil': {
      return remainder > 0;
    }
    case 'halfExpand': {
      return remainder * 2 >= step;
    }
    default: {
      // halfEven
      return (
        remainder * 2 > step || (remainder * 2 === step && quotient % 2 === 1)
      );
    }
  }
}

/**
 * 0 以上の整数を、丸めの間隔の倍数に丸める
 * 0 以上の値だけを受け取るので、`trunc` と `floor`、`expand` と `ceil` は同じになる
 * @param value 0 以上の整数
 * @param step 丸めの間隔
 * @param mode 丸め方
 */
export function roundNonNegative(
  value: number,
  step: number,
  mode: RoundingMode,
): number {
  const quotient = Math.floor(value / step);
  const remainder = value - quotient * step;
  const roundUp = isRoundedUp(remainder, step, quotient, mode);
  return (roundUp ? quotient + 1 : quotient) * step;
}
