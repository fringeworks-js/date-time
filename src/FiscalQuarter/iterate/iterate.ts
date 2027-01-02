import {
  fromFiscalQuarterParts,
  fromQuarterNumberChecked,
  toFiscalQuarterParts,
  toQuarterNumber,
} from '../../_internal/_fiscalQuarter';
import type { FiscalQuarter } from '../types';

/**
 * 2つの四半期の間の四半期を、1つずつ順に返す（両端を含む）
 *
 * `start` が `end` より後なら入れ替え、前の四半期から順に返す。
 * @param start 開始の四半期
 * @param end 終了の四半期
 * @returns 四半期を返す generator
 */
export default function* iterate(
  start: FiscalQuarter,
  end: FiscalQuarter,
): Generator<FiscalQuarter, void, undefined> {
  const [first, last] = start <= end ? [start, end] : [end, start];
  const lastNumber = toQuarterNumber(toFiscalQuarterParts(last));
  for (
    let quarterNumber = toQuarterNumber(toFiscalQuarterParts(first));
    quarterNumber <= lastNumber;
    quarterNumber += 1
  ) {
    yield fromFiscalQuarterParts(fromQuarterNumberChecked(quarterNumber));
  }
}
