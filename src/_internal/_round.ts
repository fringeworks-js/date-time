import type { RoundOptions, RoundingMode } from '../types';
import { createInvalidOptionError } from './_errors';

/**
 * 単位ごとの秒の数と、刻みの上限（上の単位の大きさ）
 */
const UNITS = {
  hour: { seconds: 3600, maximum: 24 },
  minute: { seconds: 60, maximum: 60 },
  second: { seconds: 1, maximum: 60 },
} as const;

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
 * 丸めのオプションを確かめ、刻みの秒の数・上の単位の秒の数・丸め方を返す
 * 刻みは上の単位の始まりから数える（halfEven の偶数も、上の単位の中で数える。Temporal と同じ）
 * @param options 丸めのオプション
 */
export function validateRoundOptions(options: RoundOptions): {
  step: number;
  parent: number;
  mode: RoundingMode;
} {
  if (typeof options !== 'object' || options === null) {
    throw createInvalidOptionError(
      'options',
      options,
      '{ unit, increment?, mode? }',
    );
  }
  const { unit, increment = 1, mode = 'halfExpand' } = options;
  if (!Object.prototype.hasOwnProperty.call(UNITS, unit)) {
    throw createInvalidOptionError(
      'unit',
      unit,
      "'hour', 'minute' or 'second'",
    );
  }
  const { seconds, maximum } = UNITS[unit];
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
  return { step: seconds * increment, parent: seconds * maximum, mode };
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
