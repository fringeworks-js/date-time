/**
 * 週に変換できるオブジェクト
 *
 * `{ weekYear, week }` か、日付（`{ year, month, day }`。Temporal の `PlainDate` もそのまま渡すことができる）。
 */
export type Fields =
  | {
      /**
       * 週の年（0001〜9999）
       */
      weekYear: number;

      /**
       * 週番号（1〜53）
       */
      week: number;
    }
  | {
      /**
       * 年
       */
      year: number;

      /**
       * 月（1〜12）
       */
      month: number;

      /**
       * 日
       */
      day: number;

      /**
       * 暦の名前（Temporal のオブジェクトが持つ）
       */
      calendarId?: string;
    };
