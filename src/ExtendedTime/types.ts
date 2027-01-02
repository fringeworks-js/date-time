import type { Brand } from '../_internal/_brand';

/**
 * 24時を超える時刻（`'25:30:00'`）
 *
 * 番組表の「25:30」や深夜営業の「18:00〜26:00」のように、基準日の0時から数えた時刻。00:00:00〜47:59:59。
 * 基準日は値に含まれず、日時に変換するときに渡す（GTFS の運行日と同じ考え方）。
 * 時は常に2桁なので、文字列のまま並べ替えることができる（`'23:00:00' < '25:00:00'`）。
 * 外部から受け取った文字列は `ExtendedTime.from` か `ExtendedTime.isValid` で検証してから使う。
 */
export type ExtendedTime = Brand<string, 'ExtendedTime'>;
