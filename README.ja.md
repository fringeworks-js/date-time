# @fringeworks/date-time

`@fringeworks/date-time` は、日付・時刻・年月・年度などの値を、タイムゾーンによるずれを気にせず、文字列や数値のまま扱うことができる、誰かにとっては便利なライブラリです。

**[English README is available here](./README.md)**

> **注意**: 0.x の間は、マイナーバージョンアップ（0.3 → 0.4 など）で API に互換性のない変更をする場合があります。

## 特徴

- **値は文字列と数値だけ**: 日付は `'2026-12-03'`、年は `2026` のように表します。比較や並べ替え、JSON への保存がそのままできます
- **タイムゾーンで日付がずれない**: 日付はタイムゾーンを持たないので、実行環境によって前日になることがありません
- **型ごとに関数を整理**: `CalendarDate.add`、`YearMonth.getRange` のように、型ごとの関数をエディターの補完で探すことができます
- **業務でよく使う値に対応**: 年度・四半期、締め日、ISO 週番号、24時を超える時刻（25:00 など）、日付をまたぐ時間帯を扱うことができます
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

年度や四半期のように `Date` で表すことができない値は、`FiscalQuarter.getFiscalYear` などで年や番号を取得して渡します。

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
| `add(date, duration)` | 日付に年・月・週・日を加算する（負の数で減算する） |
| `compare(a, b)` | 2つの日付を比較する |
| `from(value, options?)` | 文字列・オブジェクトを検証し、日付に変換する |
| `fromDate(date)` | `Date` のローカルでの日付 |
| `fromUtcDate(date)` | `Date` の UTC での日付 |
| `getDayOfMonth(date)` | 日付から日を取得する |
| `getDayOfWeek(date)` | 日付の曜日 |
| `getDaysBetween(start, end)` | 2つの日付の間の日数（`end - start`） |
| `getMonth(date)` | 日付から月を取得する |
| `getNextDayOfWeek(date, dayOfWeek, options?)` | 指定した曜日の、次の日付（「次の月曜」など） |
| `getNextMonthDay(date, monthDay, options?)` | 指定した月日の、次の日付（「次の誕生日」など） |
| `getPreviousDayOfWeek(date, dayOfWeek, options?)` | 指定した曜日の、前の日付（「前の月曜」など） |
| `getPreviousMonthDay(date, monthDay, options?)` | 指定した月日の、前の日付（「前回の誕生日」など） |
| `getStartOfMonth(date)` | 日付が属する月の1日 |
| `getStartOfWeek(date, options?)` | 日付が属する週の最初の日 |
| `getYear(date)` | 日付から年を取得する |
| `getYearsBetween(start, end)` | 2つの日付の間の満年数（年齢など） |
| `isValid(value)` | 値が `'YYYY-MM-DD'` 形式の、実在する日付かどうか |
| `iterate(start, end)` | 2つの日付の間の日付を、1日ずつ順に返す（両端を含む） |
| `now(options?)` | 今日の日付 |
| `toDate(date)` | 日付の0時を表す、ローカルの `Date` に変換する |
| `toDateTime(date, time)` | 日付を時刻と組み合わせて、日時にする（`Time.toDateTime(time, date)` と同じ） |
| `toMonthDay(date)` | 日付から月日を取得する（`MonthDay.fromCalendarDate` と同じ） |
| `toUtcDate(date)` | 日付の0時を表す、UTC の `Date` に変換する |
| `toWeek(date)` | 日付が属する ISO 週（`'2026-W49'`） |
| `toYearMonth(date, options?)` | 日付が属する月 |

#### `YearMonth`

年と月の組み合わせです。`'YYYY-MM'` の文字列で表します。締め日（`closingDay`）を渡すと、締め日を基準にした月として扱うことができます。

| 関数 | 説明 |
| --- | --- |
| `add(yearMonth, duration)` | 年月に年・月を加算する（負の数で減算する） |
| `compare(a, b)` | 2つの年月を比較する |
| `contains(yearMonth, value, options?)` | 日付・日時・年月が月に含まれるかどうか |
| `from(value, options?)` | 文字列・オブジェクトを検証し、年月に変換する |
| `fromCalendarDate(date, options?)` | 日付が属する月 |
| `fromDate(date)` | `Date` のローカルでの年月 |
| `fromUtcDate(date)` | `Date` の UTC での年月 |
| `getDaysInMonth(yearMonth)` | 年月の日数 |
| `getFiscalMonth(yearMonth, options?)` | 年月が年度の何か月目か |
| `getFiscalYear(yearMonth, options?)` | 年月が属する年度 |
| `getMonth(yearMonth)` | 年月から月を取得する |
| `getMonthsBetween(start, end)` | 2つの年月の間の月数（`end - start`） |
| `getQuarter(yearMonth, options?)` | 年月が年度の第何四半期か |
| `getRange(yearMonth, options?)` | 年月の日付の範囲（両端を含む） |
| `getWeeks(yearMonth, options?)` | カレンダーの週の並び |
| `getYear(yearMonth)` | 年月から年を取得する |
| `isValid(value)` | 値が `'YYYY-MM'` 形式の、正しい年月かどうか |
| `iterate(start, end)` | 2つの年月の間の年月を、1か月ずつ順に返す（両端を含む） |
| `now(options?)` | 今月 |
| `toCalendarDate(yearMonth, day)` | 年月に日を指定して、日付にする |
| `toDate(yearMonth)` | 年月の1日の0時を表す、ローカルの `Date` に変換する |
| `toFiscalQuarter(yearMonth, options?)` | 年月が属する四半期（`'2026-Q1'`） |
| `toUtcDate(yearMonth)` | 年月の1日の0時を表す、UTC の `Date` に変換する |

#### `Year`

年です。1〜9999 の数値で表します。

| 関数 | 説明 |
| --- | --- |
| `add(year, duration)` | 年に年数を加算する（負の数で減算する） |
| `compare(a, b)` | 2つの年を比較する |
| `contains(year, value)` | 日付・日時・年月が年に含まれるかどうか |
| `from(value, options?)` | 数値・文字列を検証し、年に変換する |
| `fromDate(date)` | `Date` のローカルでの年 |
| `fromUtcDate(date)` | `Date` の UTC での年 |
| `getDaysInYear(year)` | 年の日数 |
| `getRange(year)` | 年の日付の範囲（1月1日〜12月31日。両端を含む） |
| `isLeapYear(year)` | うるう年かどうか（4で割り切れ、100で割り切れない年。400で割り切れる年もうるう年） |
| `isValid(value)` | 値が年（1〜9999 の整数）かどうか |
| `now(options?)` | 今年 |
| `toCalendarDate(year, monthDay, options?)` | 年に月日を指定して、日付にする（`MonthDay.toCalendarDate(monthDay, year)` と同じ） |
| `toDate(year)` | 年の1月1日の0時を表す、ローカルの `Date` に変換する |
| `toUtcDate(year)` | 年の1月1日の0時を表す、UTC の `Date` に変換する |
| `toYearMonth(year, month)` | 年に月を指定して、年月にする |

#### `Week`

ISO 8601 の週（月曜日〜日曜日）です。`'YYYY-Www'` の文字列で表します。

| 関数 | 説明 |
| --- | --- |
| `add(week, duration)` | 週に週数を加算する（負の数で減算する） |
| `compare(a, b)` | 2つの週を比較する |
| `contains(week, value)` | 日付・日時が週に含まれるかどうか |
| `from(value, options?)` | 文字列・オブジェクトを検証し、週に変換する |
| `fromCalendarDate(date)` | 日付が属する週 |
| `fromDate(date)` | `Date` がローカルで属する週 |
| `fromUtcDate(date)` | `Date` が UTC で属する週 |
| `getRange(week)` | 週の日付の範囲（月曜〜日曜。両端を含む） |
| `getWeek(week)` | 週から週番号を取得する |
| `getWeeksBetween(start, end)` | 2つの週の間の週数（`end - start`） |
| `getWeeksInYear(weekYear)` | 週の年にある ISO 週の数 |
| `getWeekYear(week)` | 週の年 |
| `isValid(value)` | 値が `'YYYY-Www'` 形式の、その年に実在する週かどうか |
| `iterate(start, end)` | 2つの週の間の週を、1週ずつ順に返す（両端を含む） |
| `now(options?)` | 今週（ISO 週） |
| `toCalendarDate(week, dayOfWeek)` | 曜日を指定して、その週の日付にする |
| `toDate(week)` | 週の月曜の0時を表す、ローカルの `Date` に変換する |
| `toUtcDate(week)` | 週の月曜の0時を表す、UTC の `Date` に変換する |

### 年度と四半期

#### `FiscalYear`

年度です。数値で表します。デフォルトは4月始まりで、`startMonth`・`naming` で変更できます。

| 関数 | 説明 |
| --- | --- |
| `add(fiscalYear, duration)` | 年度に年数を加算する（負の数で減算する） |
| `compare(a, b)` | 2つの年度を比較する |
| `contains(fiscalYear, value, options?)` | 日付・日時・年月が年度に含まれるかどうか |
| `from(value, options?)` | 数値・文字列を検証し、年度に変換する |
| `fromDate(date, options?)` | `Date` がローカルで属する年度 |
| `fromUtcDate(date, options?)` | `Date` が UTC で属する年度 |
| `getRange(fiscalYear, options?)` | 年度の日付の範囲（両端を含む） |
| `getYearMonthRange(fiscalYear, options?)` | 年度の年月の範囲（両端を含む） |
| `isValid(value)` | 値が年度（1〜9999 の整数）かどうか |
| `now(options?)` | 今年度 |
| `toFiscalQuarter(fiscalYear, quarter)` | 年度と四半期の番号から、四半期を作る（`'2026-Q1'`） |
| `toYearMonth(fiscalYear, fiscalMonth, options?)` | 年度の何か月目かを指定して、年月にする（4月始まりの2026年度の1か月目は `2026-04`） |

#### `FiscalQuarter`

年度の四半期です。`'YYYY-Qn'` の文字列で表します。年の部分は年度なので、デフォルトでは `'2026-Q1'` は2026年4月〜6月です。

| 関数 | 説明 |
| --- | --- |
| `add(fiscalQuarter, duration)` | 四半期に年・四半期を加算する（負の数で減算する） |
| `compare(a, b)` | 2つの四半期を比較する |
| `contains(fiscalQuarter, value, options?)` | 日付・日時・年月が四半期に含まれるかどうか |
| `from(value, options?)` | 文字列・オブジェクトを検証し、四半期に変換する |
| `fromDate(date, options?)` | `Date` がローカルで属する四半期 |
| `fromUtcDate(date, options?)` | `Date` が UTC で属する四半期 |
| `fromYearMonth(yearMonth, options?)` | 年月が属する四半期 |
| `getFiscalYear(fiscalQuarter)` | 四半期から年度を取得する |
| `getQuarter(fiscalQuarter)` | 四半期から番号を取得する |
| `getQuartersBetween(start, end)` | 2つの四半期の間の四半期数（`end - start`） |
| `getRange(fiscalQuarter, options?)` | 四半期の日付の範囲（両端を含む） |
| `getYearMonthRange(fiscalQuarter, options?)` | 四半期の年月の範囲（両端を含む） |
| `isValid(value)` | 値が `'YYYY-Qn'` 形式の四半期かどうか |
| `iterate(start, end)` | 2つの四半期の間の四半期を、1つずつ順に返す（両端を含む） |
| `now(options?)` | 現在の四半期 |

#### `Quarter`

四半期の番号です。1〜4 の数値で表します。

| 関数 | 説明 |
| --- | --- |
| `getMonths(quarter, options?)` | 四半期に含まれる月 |
| `isValid(value)` | 値が四半期の番号（1〜4 の整数）かどうか |

### 時刻と日時

#### `Time`

時刻です。`'HH:mm:ss'` の文字列（秒まで）で表します。

| 関数 | 説明 |
| --- | --- |
| `add(time, duration)` | 時刻に時・分・秒・ミリ秒を加算する（負の数で減算する） |
| `compare(a, b)` | 2つの時刻を比較する |
| `from(value, options?)` | 文字列・オブジェクトを検証し、時刻に変換する |
| `fromDate(date)` | `Date` のローカルでの時刻 |
| `fromUtcDate(date)` | `Date` の UTC での時刻 |
| `getHour(time)` | 時刻から時を取得する |
| `getMinute(time)` | 時刻から分を取得する |
| `getMinutesBetween(start, end)` | 2つの時刻の差（分。`end - start`） |
| `getSecond(time)` | 時刻から秒を取得する |
| `isValid(value)` | 値が `'HH:mm:ss'` 形式の、00:00:00〜23:59:59 の時刻かどうか |
| `now(options?)` | 現在の時刻 |
| `round(time, options)` | 時刻を、時・分・秒の単位で丸める（予約枠の15分単位、入力欄の `step` など） |
| `toDate(time, date?)` | 時刻を、ローカルの `Date` に変換する |
| `toDateTime(time, date)` | 時刻を日付と組み合わせて、日時にする（`CalendarDate.toDateTime(date, time)` と同じ） |
| `toUtcDate(time, date?)` | 時刻を、UTC の `Date` に変換する |

#### `ExtendedTime`

24時を超える時刻です。翌日の1時半を `'25:30:00'` のように、`'47:59:59'` まで表すことができます。

| 関数 | 説明 |
| --- | --- |
| `add(extendedTime, duration)` | 24時を超える時刻に時・分・秒・ミリ秒を加算する（負の数で減算する） |
| `compare(a, b)` | 2つの24時を超える時刻を比較する |
| `from(value)` | 文字列・オブジェクトを検証し、24時を超える時刻に変換する |
| `fromDateTime(dateTime, date)` | 日時を、基準日の0時から数えた時刻に変換する |
| `fromTime(time, options?)` | 時刻を、24時を超える時刻に変換する（日付が変わる時刻より前なら24時間を加算する） |
| `getDayOffset(extendedTime)` | 基準日からの日数（`'25:30:00'` は 1、`'23:00:00'` は 0） |
| `getHour(extendedTime)` | 24時を超える時刻から時を取得する |
| `getMinute(extendedTime)` | 24時を超える時刻から分を取得する |
| `getSecond(extendedTime)` | 24時を超える時刻から秒を取得する |
| `isValid(value)` | 値が `'HH:mm:ss'` 形式の、00:00:00〜47:59:59 の時刻かどうか |
| `toDateTime(extendedTime, date)` | 基準日と組み合わせて、日時にする |
| `toTime(extendedTime)` | 24時間で折り返した時刻（`'25:30:00'` は `'01:30:00'`） |

#### `DateTime`

タイムゾーンを持たない日時です。`'YYYY-MM-DDTHH:mm:ss'` の文字列で表します。

| 関数 | 説明 |
| --- | --- |
| `add(dateTime, duration)` | 日時に年・月・週・日・時・分・秒・ミリ秒を加算する（負の数で減算する） |
| `compare(a, b)` | 2つの日時を比較する |
| `from(value, options?)` | 文字列・オブジェクトを検証し、日時に変換する |
| `fromDate(date, options?)` | `Date` を、指定したタイムゾーンの日時に変換する |
| `fromUtcDate(date)` | `Date` を、UTC の日時に変換する |
| `getDayOfMonth(dateTime)` | 日時から日を取得する |
| `getHour(dateTime)` | 日時から時を取得する |
| `getMinute(dateTime)` | 日時から分を取得する |
| `getMinutesBetween(start, end)` | 2つの日時の差（分。`end - start`） |
| `getMonth(dateTime)` | 日時から月を取得する |
| `getSecond(dateTime)` | 日時から秒を取得する |
| `getYear(dateTime)` | 日時から年を取得する |
| `isValid(value)` | 値が `'YYYY-MM-DDTHH:mm:ss'` 形式の、実在する日時かどうか |
| `now(options?)` | 現在の日時 |
| `round(dateTime, options)` | 日時を、時・分・秒の単位で丸める（15分単位など） |
| `toCalendarDate(dateTime, options?)` | 日時が属する日付 |
| `toDate(dateTime, options?)` | 日時を、指定したタイムゾーンの日時として `Date` に変換する |
| `toTime(dateTime)` | 日時から時刻を取得する |
| `toUtcDate(dateTime)` | 日時を、UTC の日時として `Date` に変換する |

#### `Instant`

タイムスタンプです。UTC の文字列（`'YYYY-MM-DDTHH:mm:ss.sssZ'`）で、ミリ秒まで表します。

| 関数 | 説明 |
| --- | --- |
| `add(instant, duration)` | タイムスタンプに経過時間を加算する（負の数で減算する） |
| `compare(a, b)` | 2つのタイムスタンプを比較する |
| `from(value, options?)` | 値を検証し、タイムスタンプに変換する |
| `isValid(value)` | 値が `'YYYY-MM-DDTHH:mm:ss.sssZ'` 形式の、実在するタイムスタンプかどうか |
| `now()` | 現在のタイムスタンプ |
| `toDate(instant)` | タイムスタンプを `Date` に変換する |
| `toDateTime(instant, options?)` | タイムスタンプを、指定したタイムゾーンの日時に変換する（`DateTime.from(i, { timeZone })` と同じ） |
| `toEpochMilliseconds(instant)` | タイムスタンプを、エポック（1970-01-01T00:00:00Z）からのミリ秒に変換する |

### 繰り返す値

#### `Month`

年を含まない月です。1〜12 の数値で表します。

| 関数 | 説明 |
| --- | --- |
| `add(month, duration)` | 月に月数を加算する（負の数で減算する） |
| `compare(a, b, options?)` | 2つの月を、年の最初の月から数えて比較する |
| `from(value, options?)` | 数値・文字列を検証し、月に変換する |
| `fromDate(date)` | `Date` のローカルでの月 |
| `fromUtcDate(date)` | `Date` の UTC での月 |
| `getFiscalMonth(month, options?)` | 月が年度の何か月目か（`YearMonth.getFiscalMonth` と同じ） |
| `getMaxDayOfMonth(month)` | 月の最大の日数（2月は 29） |
| `getMonthsUntil(from, to)` | ある月から、次に指定した月になるまでの月数 |
| `getQuarter(month, options?)` | 月が年度の第何四半期か（`YearMonth.getQuarter` と同じ） |
| `isValid(value)` | 値が月（1〜12 の整数）かどうか |
| `list(options?)` | 12の月を、年の最初の月から順に並べる |
| `now(options?)` | 今月の月番号 |
| `toYearMonth(month, year)` | 月に年を指定して、年月にする（`Year.toYearMonth(year, month)` と同じ） |

#### `DayOfWeek`

曜日です。1（月曜日）〜7（日曜日）の数値で表します。

| 関数 | 説明 |
| --- | --- |
| `add(dayOfWeek, duration)` | 曜日に日数を加算する（負の数で減算する） |
| `compare(a, b, options?)` | 2つの曜日を、週の最初の曜日から数えて比較する |
| `from(value, options?)` | 数値・文字列・オブジェクトを検証し、曜日に変換する |
| `fromDate(date)` | `Date` のローカルでの曜日 |
| `fromUtcDate(date)` | `Date` の UTC での曜日 |
| `getDaysUntil(from, to)` | ある曜日から、次に指定した曜日になるまでの日数 |
| `isValid(value)` | 値が曜日（ISO 8601 の 1〜7 の整数）かどうか |
| `isWeekend(dayOfWeek, options?)` | 曜日が週末かどうか |
| `list(options?)` | 7つの曜日を、週の最初の曜日から順に並べる |
| `now(options?)` | 今日の曜日 |

#### `MonthDay`

年を含まない月日です。`'MM-DD'` の文字列で表します（誕生日や記念日など）。

| 関数 | 説明 |
| --- | --- |
| `compare(a, b, options?)` | 2つの月日を、年の最初の月から数えて比較する |
| `from(value, options?)` | 文字列・オブジェクトを検証し、月日に変換する |
| `fromCalendarDate(date)` | 日付から月日を取得する（`CalendarDate.toMonthDay` と同じ） |
| `fromDate(date)` | `Date` のローカルでの月日 |
| `fromUtcDate(date)` | `Date` の UTC での月日 |
| `getDayOfMonth(monthDay)` | 月日から日を取得する |
| `getMonth(monthDay)` | 月日から月を取得する |
| `isValid(value)` | 値が `'MM-DD'` 形式の、いずれかの年に実在する月日かどうか |
| `now(options?)` | 今日の月日 |
| `toCalendarDate(monthDay, year, options?)` | 月日に年を指定して、日付にする（`Year.toCalendarDate(year, monthDay)` と同じ） |

### 時間の長さ・年や年月までの日付

#### `Duration`

時間の長さです。ミリ秒の整数で表します。時刻や日時に加算するときは、`Time.add(time, { milliseconds: duration })` のように渡します。

| 関数 | 説明 |
| --- | --- |
| `between(start, end)` | 2つの日付・時刻・日時・タイムスタンプの差（ミリ秒。`end - start`） |
| `compare(a, b)` | 2つの時間の長さを比較する |
| `from(value)` | 数値・文字列・オブジェクトを検証し、時間の長さ（ミリ秒の整数）に変換する |
| `isValid(value)` | 値が時間の長さ（安全な整数。負の数も可）かどうか |
| `round(duration, options)` | 時間の長さを、年〜ミリ秒の単位で丸める（勤務時間の15分単位の切り捨て、記録の1/100秒単位、「約3年」など） |
| `toIsoString(duration)` | 時間の長さを ISO 8601 の文字列に変換する（`5400000` は `'PT1H30M'`、`9580` は `'PT9.58S'`） |
| `toParts(duration, options?)` | 時間の長さを、年・月・週・日・時・分・秒・ミリ秒に分ける |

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
| `compare(a, b)` | 2つの値を、文字列の順で比較する |
| `from(value, options?)` | 数値・文字列・オブジェクトを検証し、年や年月までしか分からない日付に変換する |
| `getDayOfMonth(partialDate)` | 値から日を取得する |
| `getMonth(partialDate)` | 値から月を取得する |
| `getPrecision(partialDate)` | 値の精度（年まで・月まで・日まで） |
| `getRange(partialDate)` | 値に当てはまる日付の範囲（両端を含む） |
| `getYear(partialDate)` | 値から年を取得する |
| `isValid(value)` | 値が `'YYYY'`・`'YYYY-MM'`・`'YYYY-MM-DD'` のいずれかの形式で、実在するかどうか |

### 範囲

#### `DateRange`

日付の範囲です。終了日を含む `{ start, end }` で表します。

| 関数 | 説明 |
| --- | --- |
| `compare(a, b)` | 2つの範囲を比較する（開始、終了の順） |
| `contains(range, value)` | 日付・日時が範囲に含まれるかどうか（両端を含む） |
| `countDays(range)` | 範囲の日数（両端を含む。12/1〜12/7 は 7） |
| `equals(a, b)` | 2つの範囲が等しいかどうか（範囲はオブジェクトなので `===` で比較できない） |
| `from(value, options?)` | オブジェクト・文字列を検証し、日付の範囲に変換する |
| `getExclusiveEnd(range)` | 範囲の終了日の翌日（終了日を含まない条件で比較するときに使う） |
| `getIntersection(a, b)` | 2つの範囲が重なる部分 |
| `isValid(value)` | 値が `{ start, end }` の形で、どちらも日付か `null`、かつ `start <= end` かどうか |
| `iterate(range)` | 範囲の日付を、1日ずつ順に返す（両端を含む） |
| `overlaps(a, b)` | 2つの範囲が重なるかどうか（共通の日が1日でもあるか） |
| `toDateTimeRange(range)` | 日付の範囲を、日時の範囲（終了を含まない）に変換する（`DateTimeRange.toDateRange` の逆） |
| `toIsoString(range)` | 範囲を ISO 8601 の範囲の文字列に変換する（`'2026-12-01/2026-12-07'`） |
| `toYearMonthRange(range, options?)` | 日付の範囲に含まれる月の範囲（`2026-04-15〜2026-06-10` なら `2026-04〜2026-06`） |

#### `YearMonthRange`

年月の範囲です。終了月を含む `{ start, end }` で表します。

| 関数 | 説明 |
| --- | --- |
| `compare(a, b)` | 2つの範囲を比較する（開始、終了の順） |
| `contains(range, value, options?)` | 年月・日付・日時が範囲に含まれるかどうか（両端を含む） |
| `countMonths(range)` | 範囲の月数（両端を含む。2026-04〜2027-03 は 12） |
| `equals(a, b)` | 2つの範囲が等しいかどうか（範囲はオブジェクトなので `===` で比較できない） |
| `from(value, options?)` | オブジェクト・文字列を検証し、年月の範囲に変換する |
| `getExclusiveEnd(range)` | 範囲の終了の翌月（終了の月を含まない条件で比較するときに使う。`year_month < getExclusiveEnd(r)`） |
| `getIntersection(a, b)` | 2つの範囲が重なる部分 |
| `isValid(value)` | 値が `{ start, end }` の形で、どちらも年月か `null`、かつ `start <= end` かどうか |
| `iterate(range)` | 範囲の年月を、1か月ずつ順に返す（両端を含む） |
| `overlaps(a, b)` | 2つの範囲が重なるかどうか（共通の月が1か月でもあるか） |
| `toDateRange(range, options?)` | 年月の範囲を、日付の範囲に変換する |
| `toIsoString(range)` | 範囲を ISO 8601 の範囲の文字列に変換する（`'2026-04/2027-03'`） |

#### `TimeRange`

毎日繰り返す時間帯です。終了時刻を含まない `{ start, end }` で表します。終了が開始より前なら日付をまたぐ時間帯（`22:00`〜`02:00`）、同じなら24時間になります。

| 関数 | 説明 |
| --- | --- |
| `contains(range, value, options?)` | 時刻・日時（時刻の部分）が範囲に含まれるかどうか（終了は含まない） |
| `crossesMidnight(range)` | 範囲が日付をまたぐかどうか（24時を超えて続くか） |
| `equals(a, b)` | 2つの範囲の値が同じかどうか |
| `from(value, options?)` | オブジェクトを検証し、時刻の範囲に変換する |
| `getDuration(range)` | 範囲の長さ（ミリ秒。22:00〜02:00 は4時間の 14400000） |
| `isValid(value)` | 値が `{ start, end }` の形で、どちらも時刻か `null` かどうか |
| `iterate(range, step, options?)` | 範囲の時刻を、一定の間隔で順に返す（終了は含まない） |
| `overlaps(a, b)` | 2つの範囲が重なるかどうか（端が接しているだけなら重ならない） |
| `toDateTimeRange(range, date)` | 時刻の範囲に日付を指定して、日時の範囲にする |
| `toExtended(range)` | 終了が開始より後になるように、24時を超える時刻で表す（表示用） |

#### `DateTimeRange`

日時の範囲です。終了日時を含まない `{ start, end }` で表します。

| 関数 | 説明 |
| --- | --- |
| `compare(a, b)` | 2つの範囲を比較する（開始、終了の順） |
| `contains(range, dateTime, options?)` | 日時が範囲に含まれるかどうか（終了は含まない） |
| `equals(a, b)` | 2つの範囲が等しいかどうか（範囲はオブジェクトなので `===` で比較できない） |
| `from(value, options?)` | オブジェクト・文字列を検証し、日時の範囲に変換する |
| `getDuration(range)` | 範囲の長さ（ミリ秒） |
| `getDurationInTimeRange(range, timeRange)` | 範囲のうち、毎日の時間帯に含まれる部分の長さ（ミリ秒） |
| `getIntersection(a, b)` | 2つの範囲が重なる部分 |
| `isValid(value)` | 値が `{ start, end }` の形で、どちらも日時か `null`、かつ `start <= end` かどうか |
| `iterate(range, step, options?)` | 範囲の日時を、一定の間隔で順に返す（終了は含まない） |
| `overlaps(a, b)` | 2つの範囲が重なるかどうか（予約の重複の確認など） |
| `splitByDate(range, options?)` | 範囲を日ごとに分ける（日別の集計に使う） |
| `toDateRange(range)` | 日時の範囲に含まれる日付の範囲（`DateRange.toDateTimeRange` の逆） |
| `toIsoString(range)` | 範囲を ISO 8601 の範囲の文字列に変換する（`'2026-12-03T20:00:00/2026-12-04T06:00:00'`） |

## ライセンス

MIT
