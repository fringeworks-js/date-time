import type { InclusiveOptions, LeapDayOptions } from '../../types';

/**
 * 次の（前の）月日の日付を探すときのオプション
 */
export type MonthDaySearchOptions = InclusiveOptions & LeapDayOptions;
