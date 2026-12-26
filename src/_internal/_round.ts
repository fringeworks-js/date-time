import type { RoundOptions as DurationRoundOptions } from '../Duration/round/types';
import type { RoundOptions, RoundingMode } from '../types';
import { createInvalidOptionError } from './_errors';

/**
 * 丸める単位の表。単位ごとの大きさと、刻みの上限（上の単位の大きさ）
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
   * 刻みの大きさ
   */
  step: number;

  /**
   * 上の単位の大きさ
   */
  parent: number;
  mode: RoundingMode;
};

/**
 * 時刻・日時の丸めのオプションを確かめ、刻みの秒の数・上の単位の秒の数・丸め方を返す
 * 刻みは上の単位の始まりから数える（halfEven の偶数も、上の単位の中で数える。Temporal と同じ）
 * @param options 丸めのオプション
 */
export function validateRoundOptions(
  options: RoundOptions,
): ValidatedRoundOptions {
  return _validate(options, TIME_UNITS, "'hour', 'minute' or 'second'");
}

/**
 * 長さの丸めのオプションを確かめ、刻みのミリ秒の数・上の単位のミリ秒の数・丸め方を返す
 * @param options 丸めのオプション
 */
export function validateDurationRoundOptions(
  options: DurationRoundOptions,
): ValidatedRoundOptions {
  return _validate(
    options,
    DURATION_UNITS,
    "'hour', 'minute', 'second' or 'millisecond'",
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
  if (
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
  if (!ROUNDING_MODES.includes(mode)) {
    throw createInvalidOptionError(
      'mode',
      mode,
      ROUNDING_MODES.map((name) => `'${name}'`).join(', '),
    );
  }
  return { step: size * increment, parent: size * maximum, mode };
}

/**
 * 0 以上の整数を、刻みの倍数に丸める
 * 0 以上の値だけを受け取るので、`trunc` と `floor`、`expand` と `ceil` は同じになる
 * @param value 0 以上の整数
 * @param step 刻み
 * @param mode 丸め方
 */
export function roundNonNegative(
  value: number,
  step: number,
  mode: RoundingMode,
): number {
  const quotient = Math.floor(value / step);
  const remainder = value - quotient * step;
  let roundUp = false;
  switch (mode) {
    case 'trunc':
    case 'floor': {
      break;
    }
    case 'expand':
    case 'ceil': {
      roundUp = remainder > 0;
      break;
    }
    case 'halfExpand': {
      roundUp = remainder * 2 >= step;
      break;
    }
    default: {
      // halfEven
      roundUp =
        remainder * 2 > step || (remainder * 2 === step && quotient % 2 === 1);
      break;
    }
  }
  return (roundUp ? quotient + 1 : quotient) * step;
}
