# @fringeworks/date-time

`@fringeworks/date-time` は、日付・時刻・年月・年度などの値を、タイムゾーンによるずれを気にせず、文字列や数値のまま扱える、誰かにとっては便利なライブラリです。

**[English README is available here](./README.md)**

> **注意**: 0.x の間は、マイナーバージョンアップ（0.3 → 0.4 など）で API に互換性のない変更をする場合があります。

## 特徴

- **値は文字列と数値だけ**: 日付は `'2026-12-03'`、年は `2026` のように表します。比較や並べ替え、JSON への保存がそのままできます
- **タイムゾーンで日付がずれない**: 日付はタイムゾーンを持たないので、実行環境によって前日になることがありません
- **型ごとに関数を整理**: `CalendarDate.add`、`YearMonth.getRange` のように、使える関数をエディターの補完で探せます
- **業務でよく使う値に対応**: 年度・四半期、締め日、ISO 週番号、24時を超える時刻（25:00 など）、日付をまたぐ時間帯を扱えます
- **型の取り違えをコンパイル時に検出**: 日付と年月のように、文字列で表す値は型で区別します
- **依存パッケージなし**: ECMAScript の標準機能と `Intl` だけで動きます

## インストール

```bash
npm install @fringeworks/date-time
```

## 使い方

```ts
import {
  CalendarDate,
  DateRange,
  FiscalYear,
  YearMonth,
} from '@fringeworks/date-time';

const date = CalendarDate.from('2026-12-03');
CalendarDate.add(date, { days: 30 }); // '2027-01-02'
CalendarDate.add(CalendarDate.from('2026-01-31'), { months: 1 }); // '2026-02-28'
CalendarDate.getDayOfWeek(date); // 4（木曜日）

const month = CalendarDate.toYearMonth(date); // '2026-12'
YearMonth.getRange(month); // { start: '2026-12-01', end: '2026-12-31' }
YearMonth.getRange(month, { closingDay: 20 }); // { start: '2026-11-21', end: '2026-12-20' }

FiscalYear.fromDate(new Date(2027, 0, 15)); // 2026（デフォルトは4月始まり）

const week = DateRange.from('2026-12-01/2026-12-07');
DateRange.countDays(week); // 7
DateRange.getExclusiveEnd(week); // '2026-12-08'
```

## 型の種類と選び方

型の名前をクリックすると、その型の API に移動します。

| 用途 | 型 | 例 |
| --- | --- | --- |
| **日付と月** | | |
| 期限日・誕生日など、時刻のない日付 | [`CalendarDate`](#calendardate) | `'2026-12-03'` |
| 請求月や月ごとの集計（締め日にも対応） | [`YearMonth`](#yearmonth) | `'2026-12'` |
| 年 | [`Year`](#year) | `2026` |
| 週ごとの集計（月曜日始まりの ISO 週） | [`Week`](#week) | `'2026-W49'` |
| **年度と四半期** | | |
| 年度（4月始まりなど） | [`FiscalYear`](#fiscalyear) | `2026` |
| 特定の年度の四半期 | [`FiscalQuarter`](#fiscalquarter) | `'2026-Q3'` |
| 四半期の番号 | [`Quarter`](#quarter) | `3` |
| **時刻と日時** | | |
| 開店時刻など、日付のない時刻 | [`Time`](#time) | `'20:30:00'` |
| 深夜勤務の終了など、24時を超える時刻 | [`ExtendedTime`](#extendedtime) | `'25:30:00'` |
| 会議や予約など、現地時刻で決まる日時 | [`DateTime`](#datetime) | `'2026-12-03T20:30:00'` |
| 作成日時やログなどのタイムスタンプ | [`Instant`](#instant) | `'2026-12-03T11:30:00.000Z'` |
| **繰り返す値** | | |
| 「毎年12月」のような、年のない月 | [`Month`](#month) | `12` |
| 定休日などの曜日 | [`DayOfWeek`](#dayofweek) | `4`（木曜日） |
| 記念日など、毎年の月日 | [`MonthDay`](#monthday) | `'12-03'` |
| **時間の長さ・年や年月までの日付** | | |
| 作業時間・所要時間など、時間の長さ | [`Duration`](#duration) | `5400000`（ミリ秒） |
| 年や年月までしか分からない日付 | [`PartialDate`](#partialdate) | `'2026'`・`'2026-12'` |
| **範囲** | | |
| 予約期間・有効期間など、日付の範囲 | [`DateRange`](#daterange) | `{ start, end }` |
| 「4月〜翌3月」のような、年月の範囲 | [`YearMonthRange`](#yearmonthrange) | `{ start, end }` |
| 営業時間など、毎日繰り返す時間帯 | [`TimeRange`](#timerange) | `{ start, end }` |
| 貸出時間など、日時の範囲 | [`DateTimeRange`](#datetimerange) | `{ start, end }` |

迷いやすい型は、次のように選びます。

| 型 | 選び方 |
| --- | --- |
| `DateTime` と `Instant` | 予定や予約は `DateTime`、すでに起きたことの記録は `Instant` |
| `CalendarDate` と `DateTime` | 時刻が不要なら `CalendarDate`。0時の `DateTime` で代用すると、`Date` に変換したときに日付がずれることがある |
| `CalendarDate` と `MonthDay` | 生年月日は `CalendarDate`、毎年の誕生日は `MonthDay` |
| `Time` と `ExtendedTime` | 翌日の2時を、前日の `'26:00:00'` として扱うなら `ExtendedTime` |
| `FiscalQuarter` と `Quarter` | 「2026年度の第3四半期」は `FiscalQuarter`、「毎年の第3四半期」は `Quarter` |

`Year` と `FiscalYear` のように数値で表す型は、取り違えてもコンパイルエラーになりません。

型と、関数をまとめた名前空間は、同じ名前で export しています。`@fringeworks/date-time/CalendarDate` のように個別に読み込むこともできます。

```ts
import { CalendarDate } from '@fringeworks/date-time';

const due: CalendarDate = CalendarDate.from('2026-12-03');
```

## 外部から受け取った値の検証

API のレスポンスや入力欄の値は、`from`（不正な値なら `RangeError`）か `isValid` で検証してから使います。

```ts
CalendarDate.from('2026-12-03'); // '2026-12-03'
CalendarDate.from('2026/12/03'); // RangeError

if (CalendarDate.isValid(input)) {
  // input は CalendarDate
}
```

`Z` やオフセットの付いた文字列を日付や日時に変換するときは、`timeZone` を指定します。

```ts
CalendarDate.from('2026-12-03T16:00:00Z', { timeZone: 'Asia/Tokyo' }); // '2026-12-04'
```

## 範囲

範囲の終了を含むかどうかは、型によって異なります。

| 型 | 終了 | 変更するオプション |
| --- | --- | --- |
| `DateRange`・`YearMonthRange` | 含む | `from` の `excludeEnd` |
| `TimeRange`・`DateTimeRange` | 含まない | `contains`・`iterate` の `includeEnd` |

`start` か `end` を `null` にすると、開始または終了のない範囲になります（`TimeRange` では0時・24時）。範囲はオブジェクトなので、比較には `equals` を使います。

## よく使うオプション

| オプション | 内容 |
| --- | --- |
| `timeZone` | IANA のタイムゾーン名。デフォルトは実行環境のタイムゾーン |
| `dayStartHour` | 日付が変わる時刻（0〜23）。`5` なら、午前2時半は前日になる |
| `closingDay` | 締め日（1〜31 か `'last'`）。`20` なら、12月分は11月21日〜12月20日 |
| `startMonth` | 年度が始まる月。デフォルトは `4` |
| `naming` | 年度を、開始の年（デフォルト）と終了の年のどちらで呼ぶか |
| `weekStartsOn` | 週の最初の曜日。デフォルトは日曜日 |

## ほかのライブラリに値を渡す

書式を整える機能はありません。`Date` を受け取るライブラリには、`toDate` で変換して渡します。受け取った `Date` は `fromDate` で変換します。UTC で扱うときは `toUtcDate`・`fromUtcDate` を使います。

```ts
CalendarDate.toDate(CalendarDate.from('2026-12-03')); // ローカルの12月3日0時の Date
CalendarDate.fromDate(new Date()); // ローカルの今日の日付
Duration.toParts(5400000); // { hours: 1, minutes: 30, seconds: 0, milliseconds: 0 }
```

年度や四半期のように `Date` で表せない値は、`FiscalQuarter.getFiscalYear` などで年や番号を取得して渡します。

## 注意点

- **日時と日付の比較**: `'2026-12-07T10:00:00' <= '2026-12-07'` は `false` になります。日時を日付の範囲で絞り込むときは、`DateRange.getExclusiveEnd` で求めた翌日より前かどうかを調べます
- **月末の計算**: 1月31日の1か月後は、2月28日（うるう年は29日）になります
- **曜日の番号**: 日曜日は `7` です。`Date` の `getDay` とは異なります
- **夏時間**: `DateTime` は夏時間を考慮せず、1日を24時間として計算します。実際の経過時間は `Instant` で求めます
- **1秒未満**: `Time` と `DateTime` は秒までの値で、1秒未満は切り捨てます
- **2月29日生まれの年齢**: `CalendarDate.getYearsBetween` は、うるう年以外では2月28日に1歳加えます

## API

引数・オプション・型の詳細は、エディターに表示される JSDoc で確認できます。

### 日付と月

#### `CalendarDate`

時刻もタイムゾーンも持たない日付です。`'YYYY-MM-DD'` の文字列で表します。

| 関数 | 説明 |
| --- | --- |
| `add(date, duration)` | 年・月・週・日を足す（負の数で引く） |
| `compare(a, b)` | 2つの日付を比べる |
| `from(value, options?)` | 文字列やオブジェクトをチェックして、日付にする |
| `fromDate(date)` | `Date` のローカルでの日付を取り出す |
| `fromUtcDate(date)` | `Date` の UTC での日付を取り出す |
| `getDayOfMonth(date)` | 日を取り出す |
| `getDayOfWeek(date)` | 曜日を取り出す |
| `getDaysBetween(start, end)` | 2つの日付が何日離れているか（`end - start`） |
| `getMonth(date)` | 月を取り出す |
| `getNextDayOfWeek(date, dayOfWeek, options?)` | 次のその曜日の日付（「次の月曜日」） |
| `getNextMonthDay(date, monthDay, options?)` | 次のその月日の日付（「次の誕生日」） |
| `getPreviousDayOfWeek(date, dayOfWeek, options?)` | 前のその曜日の日付（「前の月曜日」） |
| `getPreviousMonthDay(date, monthDay, options?)` | 前のその月日の日付（「前回の誕生日」） |
| `getStartOfMonth(date)` | その月の1日 |
| `getStartOfWeek(date, options?)` | その週の最初の日 |
| `getYear(date)` | 年を取り出す |
| `getYearsBetween(start, end)` | `start` から `end` までの満年数（年齢・勤続年数） |
| `isValid(value)` | `'YYYY-MM-DD'` の形式で、実在する日付かどうか |
| `iterate(start, end)` | 2つの日付の間を1日ずつ順に返す（両端を含む） |
| `now(options?)` | 今日の日付 |
| `toDate(date)` | その日の0時を表す、ローカルの `Date` にする |
| `toDateTime(date, time)` | 時刻と組み合わせて日時にする（`Time.toDateTime(time, date)` と同じ） |
| `toMonthDay(date)` | 月日を取り出す（`MonthDay.fromCalendarDate` と同じ） |
| `toUtcDate(date)` | その日の0時を表す、UTC の `Date` にする |
| `toWeek(date)` | どの ISO 週に入るか（`'2026-W49'`） |
| `toYearMonth(date, options?)` | どの月に入るか（`closingDay` を渡すと、締め日で区切った月） |

#### `YearMonth`

年と月の組み合わせです。`'YYYY-MM'` の文字列で表します。締め日（`closingDay`）を渡すと、締め日で区切った月として扱えます。

| 関数 | 説明 |
| --- | --- |
| `add(yearMonth, duration)` | 年・月を足す（負の数で引く） |
| `compare(a, b)` | 2つの年月を比べる |
| `contains(yearMonth, value, options?)` | 日付・日時・年月がその月に入っているか（`closingDay` を渡すと、締め日で区切った月） |
| `from(value, options?)` | 文字列やオブジェクトをチェックして、年月にする |
| `fromCalendarDate(date, options?)` | 日付がどの月に入るか |
| `fromDate(date)` | `Date` がローカルでどの月に入るか |
| `fromUtcDate(date)` | `Date` が UTC でどの月に入るか |
| `getDaysInMonth(yearMonth)` | その月の日数 |
| `getFiscalMonth(yearMonth, options?)` | 年度の何か月目か |
| `getFiscalYear(yearMonth, options?)` | どの年度に入るか |
| `getMonth(yearMonth)` | 月を取り出す |
| `getMonthsBetween(start, end)` | 2つの年月が何か月離れているか（`end - start`） |
| `getQuarter(yearMonth, options?)` | 年度の第何四半期か |
| `getRange(yearMonth, options?)` | その月の日付の範囲（両端を含む。`closingDay` を渡すと締め日で区切った期間） |
| `getWeeks(yearMonth, options?)` | その月のカレンダーの週の並び（カレンダー表示の行） |
| `getYear(yearMonth)` | 年を取り出す |
| `isValid(value)` | `'YYYY-MM'` の形式の正しい年月かどうか |
| `iterate(start, end)` | 2つの年月の間を1か月ずつ順に返す（両端を含む） |
| `now(options?)` | 今月 |
| `toCalendarDate(yearMonth, day)` | 日を指定して、その月の日付にする |
| `toDate(yearMonth)` | 1日0時を表す、ローカルの `Date` にする |
| `toFiscalQuarter(yearMonth, options?)` | どの四半期に入るか（`'2026-Q1'`） |
| `toUtcDate(yearMonth)` | 1日0時を表す、UTC の `Date` にする |

#### `Year`

年です。1〜9999 の数値で表します。

| 関数 | 説明 |
| --- | --- |
| `add(year, duration)` | 年数を足す（負の数で引く） |
| `compare(a, b)` | 2つの年を比べる |
| `contains(year, value)` | 日付・日時・年月がその年に入っているか |
| `from(value, options?)` | 数や文字列をチェックして、年にする |
| `fromDate(date)` | `Date` のローカルでの年を取り出す |
| `fromUtcDate(date)` | `Date` の UTC での年を取り出す |
| `getDaysInYear(year)` | その年の日数 |
| `getRange(year)` | その年の日付の範囲（1月1日〜12月31日） |
| `isLeapYear(year)` | うるう年かどうか |
| `isValid(value)` | 年（1〜9999 の整数）かどうか |
| `now(options?)` | 今年 |
| `toCalendarDate(year, monthDay, options?)` | 月日を指定して日付にする（`MonthDay.toCalendarDate(monthDay, year)` と同じ） |
| `toDate(year)` | 1月1日0時を表す、ローカルの `Date` にする |
| `toUtcDate(year)` | 1月1日0時を表す、UTC の `Date` にする |
| `toYearMonth(year, month)` | 月を指定して年月にする |

#### `Week`

ISO 8601 の週（月曜日〜日曜日）です。`'YYYY-Www'` の文字列で表します。

| 関数 | 説明 |
| --- | --- |
| `add(week, duration)` | 週数を足す（負の数で引く） |
| `compare(a, b)` | 2つの週を比べる |
| `contains(week, value)` | 日付や日時がその週に入っているか |
| `from(value, options?)` | 文字列やオブジェクトをチェックして、週にする |
| `fromCalendarDate(date)` | 日付がどの週に入るか |
| `fromDate(date)` | `Date` がローカルでどの週に入るか |
| `fromUtcDate(date)` | `Date` が UTC でどの週に入るか |
| `getRange(week)` | 週の日付の範囲（月曜日〜日曜日。両端を含む） |
| `getWeek(week)` | 週番号を取り出す |
| `getWeekYear(week)` | 週の年を取り出す |
| `getWeeksBetween(start, end)` | 2つの週が何週離れているか（`end - start`） |
| `getWeeksInYear(weekYear)` | その年に ISO 週がいくつあるか |
| `isValid(value)` | `'YYYY-Www'` の形式で、その年に実在する週かどうか |
| `iterate(start, end)` | 2つの週の間を1週ずつ順に返す（両端を含む） |
| `now(options?)` | 今週（ISO 週） |
| `toCalendarDate(week, dayOfWeek)` | 曜日を指定して、その週の日付にする |
| `toDate(week)` | その週の月曜日0時を表す、ローカルの `Date` にする |
| `toUtcDate(week)` | その週の月曜日0時を表す、UTC の `Date` にする |

### 年度と四半期

#### `FiscalYear`

年度です。数値で表します。デフォルトは4月始まりで、`startMonth`・`naming` で変更できます。

| 関数 | 説明 |
| --- | --- |
| `add(fiscalYear, duration)` | 年数を足す（負の数で引く） |
| `compare(a, b)` | 2つの年度を比べる |
| `contains(fiscalYear, value, options?)` | 日付・日時・年月がその年度に入っているか |
| `from(value, options?)` | 数や文字列をチェックして、年度にする |
| `fromDate(date, options?)` | `Date` がローカルでどの年度に入るか |
| `fromUtcDate(date, options?)` | `Date` が UTC でどの年度に入るか |
| `getRange(fiscalYear, options?)` | 年度の日付の範囲（両端を含む） |
| `getYearMonthRange(fiscalYear, options?)` | 年度の年月の範囲（両端を含む） |
| `isValid(value)` | 年度（1〜9999 の整数）かどうか |
| `now(options?)` | 今年度 |
| `toFiscalQuarter(fiscalYear, quarter)` | 年度の第何四半期かを指定して、四半期にする（`'2026-Q1'`） |
| `toYearMonth(fiscalYear, fiscalMonth, options?)` | 年度の何か月目かを指定して、年月にする（4月始まりの2026年度の1か月目は `2026-04`） |

#### `FiscalQuarter`

年度の四半期です。`'YYYY-Qn'` の文字列で表します。年の部分は年度なので、デフォルトでは `'2026-Q1'` は2026年4月〜6月です。

| 関数 | 説明 |
| --- | --- |
| `add(fiscalQuarter, duration)` | 年・四半期を足す（負の数で引く） |
| `compare(a, b)` | 2つの四半期を比べる |
| `contains(fiscalQuarter, value, options?)` | 日付・日時・年月がその四半期に入っているか |
| `from(value, options?)` | 文字列やオブジェクトをチェックして、四半期にする |
| `fromDate(date, options?)` | `Date` がローカルでどの四半期に入るか |
| `fromUtcDate(date, options?)` | `Date` が UTC でどの四半期に入るか |
| `fromYearMonth(yearMonth, options?)` | 年月がどの四半期に入るか |
| `getFiscalYear(fiscalQuarter)` | 年度を取り出す |
| `getQuarter(fiscalQuarter)` | 第何四半期かを取り出す |
| `getQuartersBetween(start, end)` | 2つの四半期がいくつ離れているか（`end - start`） |
| `getRange(fiscalQuarter, options?)` | 四半期の日付の範囲（両端を含む） |
| `getYearMonthRange(fiscalQuarter, options?)` | 四半期の年月の範囲（両端を含む） |
| `isValid(value)` | `'YYYY-Qn'` の形式の四半期かどうか |
| `iterate(start, end)` | 2つの四半期の間を順に返す（両端を含む） |
| `now(options?)` | 現在の四半期 |

#### `Quarter`

四半期の番号です。1〜4 の数値で表します。

| 関数 | 説明 |
| --- | --- |
| `getMonths(quarter, options?)` | その四半期に入る月 |
| `isValid(value)` | 四半期の番号（1〜4 の整数）かどうか |

### 時刻と日時

#### `Time`

時刻です。`'HH:mm:ss'` の文字列（秒まで）で表します。

| 関数 | 説明 |
| --- | --- |
| `add(time, duration)` | 時・分・秒・ミリ秒を足す（24時間で折り返す。負の数で引く。結果の1秒未満は切り捨てる） |
| `compare(a, b)` | 2つの時刻を比べる |
| `from(value, options?)` | 文字列やオブジェクトをチェックして、時刻にする |
| `fromDate(date)` | `Date` のローカルでの時刻を取り出す |
| `fromUtcDate(date)` | `Date` の UTC での時刻を取り出す |
| `getHour(time)` | 時を取り出す |
| `getMinute(time)` | 分を取り出す |
| `getMinutesBetween(start, end)` | 2つの時刻が何分離れているか（`end - start`） |
| `getSecond(time)` | 秒を取り出す |
| `isValid(value)` | `'HH:mm:ss'` の形式で、00:00:00〜23:59:59 の時刻かどうか |
| `now(options?)` | 現在の時刻 |
| `round(time, options)` | 時・分・秒の単位で丸める（予約枠や入力欄の `step` に合わせるなど） |
| `toDate(time, date?)` | ローカルの `Date` にする |
| `toDateTime(time, date)` | 日付と組み合わせて日時にする（`CalendarDate.toDateTime(date, time)` と同じ） |
| `toUtcDate(time, date?)` | UTC の `Date` にする |

#### `ExtendedTime`

24時を超える時刻です。翌日の1時半を `'25:30:00'` のように、`'47:59:59'` まで表せます。

| 関数 | 説明 |
| --- | --- |
| `add(extendedTime, duration)` | 時・分・秒・ミリ秒を足す（負の数で引く。結果の1秒未満は切り捨てる） |
| `compare(a, b)` | 2つの時刻を比べる |
| `from(value)` | 文字列やオブジェクトをチェックして、24時を超えられる時刻にする |
| `fromDateTime(dateTime, date)` | 日時を、基準日の0時から数えた時刻にする |
| `fromTime(time, options?)` | 時刻を、1日の区切り（`dayStartHour`）より前なら24時間足して表す |
| `getDayOffset(extendedTime)` | 基準日の何日後か（`'25:30:00'` なら 1、`'23:00:00'` なら 0） |
| `getHour(extendedTime)` | 時を取り出す |
| `getMinute(extendedTime)` | 分を取り出す |
| `getSecond(extendedTime)` | 秒を取り出す |
| `isValid(value)` | `'HH:mm:ss'` の形式で、00:00:00〜47:59:59 の時刻かどうか |
| `toDateTime(extendedTime, date)` | 基準日と組み合わせて日時にする |
| `toTime(extendedTime)` | 24時間で折り返した時刻（`'25:30:00'` なら `'01:30:00'`） |

#### `DateTime`

タイムゾーンを持たない日時です。`'YYYY-MM-DDTHH:mm:ss'` の文字列で表します。

| 関数 | 説明 |
| --- | --- |
| `add(dateTime, duration)` | 長さを足す（負の数で引く。結果の1秒未満は切り捨てる） |
| `compare(a, b)` | 2つの日時を比べる |
| `from(value, options?)` | 文字列やオブジェクトをチェックして、日時にする |
| `fromDate(date, options?)` | `Date`（瞬間）を、ある場所の時計が示す日時として読む |
| `fromUtcDate(date)` | `Date` を UTC の日時として読む |
| `getDayOfMonth(dateTime)` | 日を取り出す |
| `getHour(dateTime)` | 時を取り出す |
| `getMinute(dateTime)` | 分を取り出す |
| `getMinutesBetween(start, end)` | 2つの日時が何分離れているか（`end - start`） |
| `getMonth(dateTime)` | 月を取り出す |
| `getSecond(dateTime)` | 秒を取り出す |
| `getYear(dateTime)` | 年を取り出す |
| `isValid(value)` | `'YYYY-MM-DDTHH:mm:ss'` の形式で、実在する日時かどうか |
| `now(options?)` | 現在の日時 |
| `round(dateTime, options)` | 時・分・秒の単位で丸める（15分単位など） |
| `toCalendarDate(dateTime, options?)` | どの日に入るか（`dayStartHour` で1日の区切りを変えられる） |
| `toDate(dateTime, options?)` | ある場所の時計が示す日時として、`Date`（瞬間）にする |
| `toTime(dateTime)` | 時刻の部分を取り出す |
| `toUtcDate(dateTime)` | UTC の日時として `Date` にする |

#### `Instant`

タイムスタンプです。UTC の文字列（`'YYYY-MM-DDTHH:mm:ss.sssZ'`）で、ミリ秒まで表します。

| 関数 | 説明 |
| --- | --- |
| `add(instant, duration)` | 経過時間を足す（負の数で引く） |
| `compare(a, b)` | 2つの瞬間を比べる |
| `from(value, options?)` | 値をチェックして、瞬間にする |
| `isValid(value)` | `'YYYY-MM-DDTHH:mm:ss.sssZ'` の形式で、実在する瞬間かどうか |
| `now()` | 現在の瞬間 |
| `toDate(instant)` | `Date` にする |
| `toDateTime(instant, options?)` | ある場所の時計が示す日時にする（`DateTime.from(i, { timeZone })` と同じ） |
| `toEpochMilliseconds(instant)` | エポック（1970-01-01T00:00:00Z）からのミリ秒にする |

### 繰り返す値

#### `Month`

年を含まない月です。1〜12 の数値で表します。

| 関数 | 説明 |
| --- | --- |
| `add(month, duration)` | 月数を足す（負の数で引く） |
| `compare(a, b, options?)` | 年の始まりの月（`startMonth`）から数えて、2つの月を比べる |
| `from(value, options?)` | 数や文字列をチェックして、月にする |
| `fromDate(date)` | `Date` のローカルでの月を取り出す |
| `fromUtcDate(date)` | `Date` の UTC での月を取り出す |
| `getFiscalMonth(month, options?)` | 年度の何か月目か（`YearMonth.getFiscalMonth` と同じ） |
| `getMaxDayOfMonth(month)` | その月の最大の日数（2月は 29） |
| `getMonthsUntil(from, to)` | ある月から、次の別の月まで何か月あるか |
| `getQuarter(month, options?)` | 年度の第何四半期か（`YearMonth.getQuarter` と同じ） |
| `isValid(value)` | 月（1〜12 の整数）かどうか |
| `list(options?)` | 12の月を年の始まりの月から順に並べる |
| `now(options?)` | 今月 |
| `toYearMonth(month, year)` | 年を指定して年月にする（`Year.toYearMonth(year, month)` と同じ） |

#### `DayOfWeek`

曜日です。1（月曜日）〜7（日曜日）の数値で表します。

| 関数 | 説明 |
| --- | --- |
| `add(dayOfWeek, duration)` | 日数を足す（負の数で引く） |
| `compare(a, b, options?)` | 週の始まりから数えて、2つの曜日を比べる |
| `from(value, options?)` | 数・文字列・オブジェクトをチェックして、曜日にする |
| `fromDate(date)` | `Date` のローカルでの曜日を取り出す |
| `fromUtcDate(date)` | `Date` の UTC での曜日を取り出す |
| `getDaysUntil(from, to)` | ある曜日から、次の別の曜日まで何日あるか |
| `isValid(value)` | 曜日（ISO 8601 の 1〜7 の整数）かどうか |
| `isWeekend(dayOfWeek, options?)` | 週末かどうか |
| `list(options?)` | 7つの曜日を週の始まりから順に並べる |
| `now(options?)` | 今日の曜日 |

#### `MonthDay`

年を含まない月日です。`'MM-DD'` の文字列で表します（誕生日や記念日など）。

| 関数 | 説明 |
| --- | --- |
| `compare(a, b, options?)` | 年の始まりの月から数えて、2つの月日を比べる |
| `from(value, options?)` | 文字列やオブジェクトをチェックして、月日にする |
| `fromCalendarDate(date)` | 日付から月日を取り出す（`CalendarDate.toMonthDay` と同じ） |
| `fromDate(date)` | `Date` のローカルでの月日を取り出す |
| `fromUtcDate(date)` | `Date` の UTC での月日を取り出す |
| `getDayOfMonth(monthDay)` | 日を取り出す |
| `getMonth(monthDay)` | 月を取り出す |
| `isValid(value)` | `'MM-DD'` の形式で、いずれかの年に実在する月日かどうか |
| `now(options?)` | 今日の月日 |
| `toCalendarDate(monthDay, year, options?)` | 年を指定して日付にする（`Year.toCalendarDate(year, monthDay)` と同じ） |

### 時間の長さ・年や年月までの日付

#### `Duration`

時間の長さです。ミリ秒の整数で表します。時刻や日時に足すときは、`Time.add(time, { milliseconds: duration })` のように渡します。

| 関数 | 説明 |
| --- | --- |
| `between(start, end)` | 2つの日付・時刻・日時・瞬間の差（ミリ秒。`end - start`） |
| `compare(a, b)` | 2つの長さを比べる |
| `from(value)` | 数・文字列・オブジェクトをチェックして、長さ（ミリ秒の整数）にする。1ミリ秒より細かい値は切り捨てる |
| `isValid(value)` | 長さ（安全な整数。負の数も可）かどうか |
| `round(duration, options)` | 年〜ミリ秒の単位で丸める（勤務時間を15分単位で切り捨てる、記録を1/100秒単位にするなど）。デフォルトは四捨五入 |
| `toIsoString(duration)` | ISO 8601 の期間の文字列にする（`5400000` なら `'PT1H30M'`、`9580` なら `'PT9.58S'`） |
| `toParts(duration, options?)` | 年・月・週・日・時・分・秒・ミリ秒に分ける（いちばん大きい単位は `largestUnit` で選び、デフォルトは時。`smallestUnit` を渡すと、その単位に丸める） |

##### 年と月に分ける

`toParts` の `largestUnit` に `'year'` か `'month'` を指定します。開始日を `relativeTo` に渡すと、実際の暦で計算します。渡さなければ、1年を365日、1か月を30日とした目安になります。

```ts
const start = CalendarDate.from('2024-10-15');
const contract = Duration.between(start, CalendarDate.from('2027-01-20'));
Duration.toParts(contract, { largestUnit: 'year', relativeTo: start }); // { years: 2, months: 3, days: 5, hours: 0, … }
```

`Duration.between` は終了日を含みません。「4月1日〜翌年3月31日」をちょうど1年とするときは、翌日の4月1日を渡します。

#### `PartialDate`

年や年月までしか分からない日付です。`'YYYY'`・`'YYYY-MM'`・`'YYYY-MM-DD'` のいずれかの文字列で表します。

| 関数 | 説明 |
| --- | --- |
| `compare(a, b)` | 文字列の順で2つの値を比べる |
| `from(value, options?)` | 数・文字列・オブジェクトをチェックして、精度が分からない日付にする |
| `getDayOfMonth(partialDate)` | 日を取り出す（分からなければ `undefined`） |
| `getMonth(partialDate)` | 月を取り出す（分からなければ `undefined`） |
| `getPrecision(partialDate)` | どこまで分かっているか（`'year'`・`'month'`・`'day'`） |
| `getRange(partialDate)` | その値が指しうる日付の範囲（両端を含む） |
| `getYear(partialDate)` | 年を取り出す |
| `isValid(value)` | `'YYYY'`・`'YYYY-MM'`・`'YYYY-MM-DD'` のいずれかで、実在する値かどうか |

### 範囲

#### `DateRange`

日付の範囲です。終了日を含む `{ start, end }` で表します。

| 関数 | 説明 |
| --- | --- |
| `compare(a, b)` | 2つの範囲を比べる（始まり、次に終わりの順） |
| `contains(range, value)` | 日付や日時が範囲に入っているか（両端を含む） |
| `countDays(range)` | 日数（両端を含む。12/1〜12/7 なら 7） |
| `equals(a, b)` | 2つの範囲が等しいか（範囲はオブジェクトなので `===` では比べられない） |
| `from(value, options?)` | オブジェクトや ISO 8601 の期間の文字列をチェックして、日付の範囲にする（`excludeEnd` で終わりの日を除ける） |
| `getExclusiveEnd(range)` | 終わりの翌日（終わりを含めない条件で比べるときに使う） |
| `getIntersection(a, b)` | 2つの範囲が重なる部分 |
| `isValid(value)` | `{ start, end }` の形で、どちらも日付か `null`、かつ `start <= end` か |
| `iterate(range)` | 範囲の日付を1日ずつ順に返す（両端を含む） |
| `overlaps(a, b)` | 2つの範囲に共通の日が1日でもあるか |
| `toDateTimeRange(range)` | 終わりを含まない日時の範囲にする（`DateTimeRange.toDateRange` の逆） |
| `toIsoString(range)` | ISO 8601 の期間の文字列にする（`'2026-12-01/2026-12-07'`） |
| `toYearMonthRange(range, options?)` | 範囲がかかる月の範囲（`2026-04-15`〜`2026-06-10` なら `2026-04`〜`2026-06`） |

#### `YearMonthRange`

年月の範囲です。終了月を含む `{ start, end }` で表します。

| 関数 | 説明 |
| --- | --- |
| `compare(a, b)` | 2つの範囲を比べる（始まり、次に終わりの順） |
| `contains(range, value, options?)` | 年月・日付・日時が範囲に入っているか（両端を含む） |
| `countMonths(range)` | 月数（両端を含む。2026-04〜2027-03 なら 12） |
| `equals(a, b)` | 2つの範囲が等しいか（範囲はオブジェクトなので `===` では比べられない） |
| `from(value, options?)` | オブジェクトや ISO 8601 の期間の文字列をチェックして、年月の範囲にする（`excludeEnd` で終わりの月を除ける） |
| `getExclusiveEnd(range)` | 終わりの翌月（終わりを含めない条件で比べるときに使う） |
| `getIntersection(a, b)` | 2つの範囲が重なる部分 |
| `isValid(value)` | `{ start, end }` の形で、どちらも年月か `null`、かつ `start <= end` か |
| `iterate(range)` | 範囲の年月を1か月ずつ順に返す（両端を含む） |
| `overlaps(a, b)` | 2つの範囲に共通の月が1か月でもあるか |
| `toDateRange(range, options?)` | 日付の範囲にする（`closingDay` を渡すと締め日で区切った期間） |
| `toIsoString(range)` | ISO 8601 の期間の文字列にする（`'2026-04/2027-03'`） |

#### `TimeRange`

毎日繰り返す時間帯です。終了時刻を含まない `{ start, end }` で表します。終了が開始より前なら日付をまたぐ時間帯（`22:00`〜`02:00`）、同じなら24時間になります。

| 関数 | 説明 |
| --- | --- |
| `contains(range, value, options?)` | 時刻（日時ならその時刻の部分）が範囲に入っているか（終わりは含まない。`includeEnd` で含められる） |
| `crossesMidnight(range)` | 日付をまたぐかどうか |
| `equals(a, b)` | 2つの範囲の値が同じか |
| `from(value, options?)` | オブジェクトをチェックして、時刻の範囲にする |
| `getDuration(range)` | 長さ（ミリ秒。22:00〜02:00 なら4時間で 14400000） |
| `isValid(value)` | `{ start, end }` の形で、どちらも時刻か `null` か |
| `iterate(range, step, options?)` | 一定の間隔で時刻を順に返す（終わりは含まない。`includeEnd` で含められる） |
| `overlaps(a, b)` | 2つの範囲が重なるか（端が接しているだけなら重ならない） |
| `toDateTimeRange(range, date)` | 日付を指定して、その日の日時の範囲にする |
| `toExtended(range)` | 終わりが始まりより後になるように、24時を超える時刻で表す（表示用） |

#### `DateTimeRange`

日時の範囲です。終了日時を含まない `{ start, end }` で表します。

| 関数 | 説明 |
| --- | --- |
| `compare(a, b)` | 2つの範囲を比べる（始まり、次に終わりの順） |
| `contains(range, dateTime, options?)` | 日時が範囲に入っているか（終わりは含まない。`includeEnd` で含められる） |
| `equals(a, b)` | 2つの範囲が等しいか（範囲はオブジェクトなので `===` では比べられない） |
| `from(value, options?)` | オブジェクトや ISO 8601 の期間の文字列をチェックして、日時の範囲にする |
| `getDuration(range)` | 長さ（ミリ秒） |
| `getDurationInTimeRange(range, timeRange)` | 範囲のうち、毎日の時間帯に当たる部分の長さ（ミリ秒）。シフトのうち深夜の時間など |
| `getIntersection(a, b)` | 2つの範囲が重なる部分 |
| `isValid(value)` | `{ start, end }` の形で、どちらも日時か `null`、かつ `start <= end` か |
| `iterate(range, step, options?)` | 一定の間隔で日時を順に返す（終わりは含まない。`includeEnd` で含められる） |
| `overlaps(a, b)` | 2つの範囲が重なるか（予約の重複チェックなど） |
| `splitByDate(range, options?)` | 日ごとに分ける（日別の集計に使う） |
| `toDateRange(range)` | 範囲がかかる日付の範囲（`DateRange.toDateTimeRange` の逆） |
| `toIsoString(range)` | ISO 8601 の期間の文字列にする（`'2026-12-03T20:00:00/2026-12-04T06:00:00'`） |

## ライセンス

MIT
