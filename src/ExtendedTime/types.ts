import type { Brand } from '../_internal/_brand';

/**
 * 24時を超える時刻（`'25:30:00'`）
 * 番組表の「25:30」、深夜営業の「18:00〜26:00」のように、基準の日の0時から数えた時刻。00:00:00〜47:59:59。
 * 基準の日は値に持たず、日時にするときに渡す（GTFS の運行日と同じ考え方）。
 * 時は常に2桁なので、文字列のまま並べ替えられる（`'23:00:00' < '25:00:00'`）。
 * 外から来た文字列は `ExtendedTime.from` か `ExtendedTime.isValid` で確かめてから使う
 */
export type ExtendedTime = Brand<string, 'ExtendedTime'>;
