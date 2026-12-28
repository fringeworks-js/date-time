# @fringeworks/date-time

`@fringeworks/date-time` は、日付・時刻・年月・年度といった暦の値を、タイムゾーンの落とし穴を気にせずに、ただの文字列や数として扱える、誰かにとっては便利なライブラリです。

**[English README is available here](./README.md)**

## 特徴

- **値はただの文字列と数**: 日付は `'2026-12-03'`、年月は `'2026-12'`、年は `2026` で表します。`===` での比較や `sort`、JSON・IndexedDB への保存、`structuredClone`、HTML の入力欄の `value` に、変換せずにそのまま使えます
- **タイムゾーンに振り回されない**: 日付には時刻もタイムゾーンもないので、実行する環境によって前日にずれることがありません。タイムゾーンを意識するのは、瞬間（`Date` など）と変換するときだけです
- **値の種類ごとに関数をまとめている**: `CalendarDate.add`、`YearMonth.getRange`、`FiscalYear.contains` のように種類ごとの名前空間に分かれているので、エディターの補完から使える関数を探せます
- **業務システムでよく使う値に対応**: 年度・四半期、締め日で区切る月、ISO 週番号、24時を超える時刻（25:00 など）、日付をまたぐ時間帯、年や年月までしか分からない日付を扱えます
- **ブランド型で取り違えを防ぐ**: `CalendarDate` も `YearMonth` も実行時はただの文字列ですが、型の上では区別されるので、取り違えるとコンパイルエラーになります
- **環境を選ばない**: 依存パッケージはなく、ECMAScript の標準機能と `Intl` だけで動きます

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

## 基本的な考え方

### 値の表し方

値は種類ごとに ISO 8601 の形式の文字列で表します。決まった文字列の形式がない種類は、数で表します。

どの型を使えばよいかは、次の表で表したいものから選んでください。型の名前を押すと、その型の API の説明に移ります。

| 表したいもの | 使う型 | 例 |
| --- | --- | --- |
| **日付と月** | | |
| 期限日・誕生日など、時刻のない日付 | [`CalendarDate`](#calendardate) | `'2026-12-03'` |
| 請求月や月ごとの集計（締め日で区切る月も） | [`YearMonth`](#yearmonth) | `'2026-12'` |
| 年 | [`Year`](#year) | `2026` |
| 週ごとの集計（月曜日始まりの ISO 週） | [`Week`](#week) | `'2026-W49'` |
| **年度と四半期** | | |
| 年度（4月始まりなど） | [`FiscalYear`](#fiscalyear) | `2026` |
| 年度の四半期（2026年度の第3四半期など） | [`FiscalQuarter`](#fiscalquarter) | `'2026-Q3'` |
| 年を決めない四半期の番号 | [`Quarter`](#quarter) | `3` |
| **時刻と日時** | | |
| 開店時刻など、日付のない時刻 | [`Time`](#time) | `'20:30:00'` |
| 深夜にまたがる勤務の終わりなど、24時を超える時刻 | [`ExtendedTime`](#extendedtime) | `'25:30:00'` |
| 会議や予約など、その土地の時計で決まる日時 | [`DateTime`](#datetime) | `'2026-12-03T20:30:00'` |
| 作成日時やログなど、起きた瞬間の記録 | [`Instant`](#instant) | `'2026-12-03T11:30:00.000Z'` |
| **くり返す値** | | |
| 「毎年12月」のような、年のない月 | [`Month`](#month) | `12` |
| 定休日など、曜日 | [`DayOfWeek`](#dayofweek) | `4`（木曜日） |
| 記念日の通知など、毎年来る月日 | [`MonthDay`](#monthday) | `'12-03'` |
| **長さと、精度が分からない日付** | | |
| 作業時間・契約期間など、時間の長さ | [`Duration`](#duration) | `5400000`（ミリ秒） |
| 年や年月までしか分からない日付 | [`PartialDate`](#partialdate) | `'2026'`・`'2026-12'`・`'2026-12-03'` |
| **範囲** | | |
| 予約期間・有効期間など、日付の範囲（両端を含む） | [`DateRange`](#daterange) | `{ start, end }` |
| 「4月〜翌3月」のような、年月の範囲 | [`YearMonthRange`](#yearmonthrange) | `{ start, end }` |
| 営業時間など、毎日くり返す時間帯 | [`TimeRange`](#timerange) | `{ start, end }` |
| 貸出時間など、日時の範囲（終わりを含まない） | [`DateTimeRange`](#datetimerange) | `{ start, end }` |

表だけでは決めにくい組み合わせについて、それぞれの型が何を表すかと、どちらを選べばよいかをまとめます。

**`DateTime` と `Instant`（日時）**

- `DateTime` は、時計に表示されるとおりの日付と時刻です。タイムゾーンを持たないので、「12月3日20時半に東京の会議室で」のように、その土地の時計で決まる予定や予約に向いています。
- `Instant` は、世界中で同じ一点を指す瞬間です。UTC で表すので、データを作った日時やログ、ほかのシステムとやり取りするタイムスタンプに向いています。画面に出すときに、見る人の場所の時刻に変換します。ミリ秒まで持つので、ログの間隔のように1秒より細かい経過時間を求めるときにも使います（`DateTime` は秒までで、ミリ秒は切り捨てます）。
- 選び方：これから先の予定で「現地の何時か」が大事なら `DateTime`、もう起きたことの記録なら `Instant` を使います。

**`CalendarDate` と `DateTime`（日付）**

- `CalendarDate` は、時刻を持たない日付です。期限日・誕生日・祝日のように、日付だけに意味がある値に使います。
- `DateTime` は、日付と時刻の組み合わせです。時刻にも意味がある値に使います。
- 選び方：時刻に意味がなければ `CalendarDate` を使います。日付を `DateTime` の0時（`'2026-12-03T00:00:00'`）で代わりに持つと、瞬間に変換したときに前の日になるなど、日付がずれる原因になります。

**`CalendarDate` と `MonthDay`（誕生日や記念日）**

- `CalendarDate` は、年を含む日付です。生年月日（`'1990-12-03'`）はこちらで持ちます。年齢の計算（`CalendarDate.getYearsBetween`）にも使えます。
- `MonthDay` は、年を含まない月日（`'12-03'`）です。「毎年12月3日」のように、毎年くり返す日を表します。
- 選び方：その日そのものを記録するなら `CalendarDate`、毎年の通知や表示に使う月日なら `MonthDay` を使います。生年月日からは `MonthDay.fromCalendarDate` で月日を取り出せます。

**`Year` と `FiscalYear`（年）**

- `Year` は、1月〜12月の暦の年です。
- `FiscalYear` は、年度です。年度の始まりの月（デフォルトは4月）から数えるので、デフォルトでは2026年度は2026年4月〜2027年3月です。
- 選び方：会計・予算・学校のように、年度で区切る業務なら `FiscalYear` を使います。どちらも数で表すので、値だけでは区別できません。変数名や型で区別してください。

**`Quarter` と `FiscalQuarter`（四半期）**

- `Quarter` は、年を含まない四半期の番号（`1`〜`4`）です。「毎年の第3四半期」のように、年を決めずに扱うときに使います。
- `FiscalQuarter` は、年度を含む四半期（`'2026-Q3'`）です。「2026年度の第3四半期」のように、特定の3か月を指すときに使います。
- 選び方：特定の年度の四半期なら `FiscalQuarter` を使います。どちらも年度の定義（デフォルトは4月始まり）に従って数えるので、第1四半期は4月〜6月です。1月〜3月を第1四半期にしたいときは、`startMonth: 1` を渡します。

**`Time` と `ExtendedTime`（時刻）**

- `Time` は、0時〜23時59分59秒の時刻です。開店時刻やアラームのように、1日の中に収まる時刻に使います。
- `ExtendedTime` は、24時を超えて表せる時刻です。夜22時から翌朝2時までの勤務の終わりを `'26:00:00'` と書くように、日付をまたいだ時刻を前の日の続きとして表せます。
- 選び方：深夜にまたがる勤務や営業時間を、前の日のものとして扱いたいなら `ExtendedTime` を使います。`Time` で持つと、終わり（`'02:00:00'`）が始まり（`'22:00:00'`）より前になり、比べたり並べたりするときに場合分けが要ります。

**`Duration`（長さ）**

- `Duration` は、ミリ秒で数える長さです。作業時間・所要時間・競技の記録・「3日後」のように、週・日・時・分・秒・ミリ秒で表せる長さに使います。1日は24時間として数えます。24時間を超えても日に繰り上げないので、「100時間5分」のような長さも時・分・秒のまま扱えます（`Duration.toParts` は、`largestUnit` を指定したときだけ日や週に分けます）。競技の「125分30秒」や映画の「142分」のように時にも繰り上げない長さは、`largestUnit` に `'minute'` を指定して取り出します。勤務時間のように分までの長さは `Duration.round` で分単位にそろえ、表示で秒を出さないようにします。
- 契約年数や経験年数のように年・月で見せたい長さも、`Duration` で持ちます。表示するときに、`Duration.toParts` の `largestUnit` に `'year'` か `'month'` を指定して分けます。始まりの日が決まっていれば `relativeTo` に渡すと、実際の暦で正確に分けます。始まりの日がなければ、1年を365日、1か月を30日とした目安になります（[年と月に分ける](#年と月に分ける)を参照）。
- 「3か月後」のように日付を月単位で動かすときは、`Duration` にせず、`CalendarDate.add(date, { months: 3 })` と書きます。1か月の日数は28〜31日と決まっていないので、`Duration.from({ months: 3 })` はエラーになります。

同じ種類の文字列なら、文字列として並べた順がそのまま時間の順になります。そのため `<` や `===`、`Array#sort` を、比較関数を書かずにそのまま使えます。範囲はプレーンなオブジェクトなので、比べるときは `equals` を使います。

種類ごとに、関数をまとめた名前空間と、同じ名前の型を export しています。

```ts
import { CalendarDate, YearMonth } from '@fringeworks/date-time';

const due: CalendarDate = CalendarDate.from('2026-12-03');
const months: YearMonth[] = [...YearMonth.iterate(YearMonth.from('2026-04'), YearMonth.from('2027-03'))];
```

名前空間は、`@fringeworks/date-time/CalendarDate` のように個別のパスから読み込むこともできます。

### 外部から受け取った値のチェック

型はブランド型なので、`CalendarDate` を受け取る関数にただの文字列は渡せません。API のレスポンスや JSON、URL のパラメーター、入力欄の値など、プログラムの外から受け取った値は、`from`（不正な値なら `RangeError` を投げる）か `isValid`（型ガード）でチェックしてから使います。

```ts
CalendarDate.from('2026-12-03'); // '2026-12-03'
CalendarDate.from('2026-12-03T20:30:00'); // '2026-12-03'（日付の部分を取り出す）
CalendarDate.from({ year: 2026, month: 12, day: 3 }); // Temporal の PlainDate も渡せる
CalendarDate.from('2026/12/03'); // RangeError（表示用の形式は受け付けない）

if (CalendarDate.isValid(input)) {
  // この中では input は CalendarDate
}
```

`Z` やオフセットの付いた文字列は、どの場所の時刻として読むかを指定しないと `RangeError` になります。場所によって日付が変わるためです。

```ts
CalendarDate.from('2026-12-03T16:00:00Z'); // RangeError
CalendarDate.from('2026-12-03T16:00:00Z', { timeZone: 'Asia/Tokyo' }); // '2026-12-04'
```

値を受け取る関数は、型が正しければ中身もそのまま信頼します。ただし、数で表す種類（`Year`・`Month`・`Duration` など）は数にブランドを付けられないため、関数の中でチェックします。

### よく使うオプション

| オプション | 主な関数 | 意味 |
| --- | --- | --- |
| `timeZone` | `now`・`from`・`Date` や瞬間との変換 | どの場所の時刻として読むか（IANA のタイムゾーン名。省略するとローカル） |
| `dayStartHour` | `now`・`from`・`DateTime.toCalendarDate` など | 1日の区切りとする時刻（0〜23 時）。`5` なら、午前2時半は前日として扱う |
| `closingDay` | `YearMonth`・`CalendarDate.toYearMonth`・範囲 | 締め日（1〜31 か `'last'`）。`20` なら、12月分は 11月21日〜12月20日 |
| `startMonth`・`naming` | `FiscalYear`・`FiscalQuarter`・`YearMonth.getFiscalYear` など | 年度の始まりの月（デフォルトは `4`）と、年度を始まりの年（デフォルト）と終わりの年のどちらで呼ぶか |
| `weekStartsOn` | `CalendarDate.getStartOfWeek`・`YearMonth.getWeeks`・`DayOfWeek.list` など | 週の始まりの曜日（デフォルトは日曜日。`Week` は常に ISO 8601 に従って月曜日始まり） |

年度の定義は、定数として1か所にまとめておき、各関数に渡す使い方を想定しています。

```ts
const fiscal = { startMonth: 10, naming: 'endYear' } as const;
FiscalYear.fromDate(new Date(2026, 9, 1), fiscal); // 2027
FiscalYear.getRange(FiscalYear.from(2027), fiscal); // { start: '2026-10-01', end: '2027-09-30' }
```

### `Date` との変換

`fromDate`・`toDate` はローカルのタイムゾーンで、`fromUtcDate`・`toUtcDate` は UTC で `Date` と変換します。`Date` を受け取ったらすぐに値へ変換し、ほかのライブラリが `Date` を必要とするところでだけ `Date` に戻すのがおすすめです。

```ts
CalendarDate.fromDate(new Date()); // ローカルの今日の日付
CalendarDate.toDate(CalendarDate.from('2026-12-03')); // ローカルの12月3日0時
DateTime.toDate(DateTime.from('2026-12-03T20:30'), { timeZone: 'America/New_York' }); // ニューヨーク時間の12月3日20時30分
```

### 片側が開いた範囲

`DateRange`・`YearMonthRange`・`DateTimeRange` では、端を `null` にすると、その側に限りのない範囲になります（`{ start: '2026-12-01', end: null }` は「12月1日以降」）。`contains`・`overlaps`・`getIntersection` はこうした範囲でも使えますが、両端が必要な関数（`countDays`・`iterate` など）は `RangeError` を投げます。`YearMonth.getRange` のように必ず両端がある範囲を返す関数は `Bounded` 型を返すので、`null` のチェックをせずに使えます。

## API

各表には関数と引数の名前を載せています。引数やオプションの詳しい説明は、エディターに表示される JSDoc を見てください。

### 共通のオプションの型

パッケージのルートから export しています。

| 型 | 説明 |
| --- | --- |
| `FiscalYearOptions` | `{ startMonth?, naming? }`: 年度の定義 |
| `ClosingDayOptions` | `{ closingDay? }`: 締め日 |
| `DayBoundaryOptions` | `{ timeZone?, dayStartHour? }`: `now` で「今日」をどう決めるか |
| `ParseOptions` | `{ timeZone?, offset?, dayStartHour? }`: `from` で日時の文字列をどう読むか |
| `TimeZoneOptions` | `{ timeZone? }` |
| `WeekStartOptions` | `{ weekStartsOn? }` |
| `MonthStartOptions` | `{ startMonth? }`: 月を並べるときに、どの月から始めるか |
| `InclusiveOptions` | `{ inclusive? }`: 「次の〜」「前の〜」を探すときに、基準の日付そのものも含めるか |
| `LeapDayOptions` | `{ leapDay? }`: うるう年以外の年で、2月29日をどの日として扱うか（`'feb28'`・`'mar1'`） |
| `RoundOptions`・`RoundingMode` | `{ unit, increment?, mode? }`: `round` の丸め方 |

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

| 型 | 説明 |
| --- | --- |
| `CalendarDate.CalendarDate` | 日付（`'2026-12-03'`） |
| `CalendarDate.DurationLike` | `add` に渡す量（`{ years?, months?, weeks?, days? }`） |
| `CalendarDate.Fields` | `from` に渡せるオブジェクト（`{ year, month, day }`） |
| `CalendarDate.MonthDaySearchOptions` | `getNextMonthDay`・`getPreviousMonthDay` のオプション（`inclusive`・`leapDay`） |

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

| 型 | 説明 |
| --- | --- |
| `YearMonth.YearMonth` | 年月（`'2026-12'`） |
| `YearMonth.DurationLike` | `add` に渡す量（`{ years?, months? }`） |
| `YearMonth.Fields` | `from` に渡せるオブジェクト（`{ year, month }`） |
| `YearMonth.GetWeeksOptions` | `getWeeks` のオプション（`weekStartsOn`・`outsideDays`） |

#### `Year`

年です。1〜9999 の数で表します。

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

| 型 | 説明 |
| --- | --- |
| `Year.Year` | 年（数。`2026`） |
| `Year.DurationLike` | `add` に渡す量（`{ years }`） |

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

| 型 | 説明 |
| --- | --- |
| `Week.Week` | ISO の週（`'2026-W49'`） |
| `Week.DurationLike` | `add` に渡す量（`{ weeks }`） |
| `Week.Fields` | `from` に渡せるオブジェクト（`{ weekYear, week }`、日付の `{ year, month, day }`） |

### 年度と四半期

#### `FiscalYear`

年度です。数で表します。年度の定義（`startMonth`・`naming`）はオプションで渡し、デフォルトは4月始まりで、始まりの年で呼びます。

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

| 型 | 説明 |
| --- | --- |
| `FiscalYear.FiscalYear` | 年度（数。`2026`） |
| `FiscalYear.DurationLike` | `add` に渡す量（`{ years }`） |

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

| 型 | 説明 |
| --- | --- |
| `FiscalQuarter.FiscalQuarter` | 年度の四半期（`'2026-Q1'`） |
| `FiscalQuarter.DurationLike` | `add` に渡す量（`{ years?, quarters? }`） |
| `FiscalQuarter.Fields` | `from` に渡せるオブジェクト（`{ fiscalYear, quarter }`） |

#### `Quarter`

四半期の番号です。1〜4 の数で表します。

| 関数 | 説明 |
| --- | --- |
| `getMonths(quarter, options?)` | その四半期に入る月 |
| `isValid(value)` | 四半期の番号（1〜4 の整数）かどうか |

| 型 | 説明 |
| --- | --- |
| `Quarter.Quarter` | 四半期の番号（`1`〜`4`） |

### 時刻と日時

#### `Time`

時刻です。`'HH:MM:SS'` の文字列（秒まで）で表します。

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
| `isValid(value)` | `'HH:MM:SS'` の形式で、00:00:00〜23:59:59 の時刻かどうか |
| `now(options?)` | 現在の時刻 |
| `round(time, options)` | 時・分・秒の単位で丸める（予約枠や入力欄の `step` に合わせるなど） |
| `toDate(time, date?)` | ローカルの `Date` にする |
| `toDateTime(time, date)` | 日付と組み合わせて日時にする（`CalendarDate.toDateTime(date, time)` と同じ） |
| `toUtcDate(time, date?)` | UTC の `Date` にする |

| 型 | 説明 |
| --- | --- |
| `Time.Time` | 時刻（`'20:30:00'`） |
| `Time.DurationLike` | `add` に渡す量（`{ hours?, minutes?, seconds?, milliseconds? }`） |
| `Time.Fields` | `from` に渡せるオブジェクト（`{ hour, minute?, second? }`） |
| `Time.FromOptions` | `from` のオプション（`timeZone`・`offset`） |
| `Time.NowOptions` | `now` のオプション（`timeZone`・`smallestUnit`） |

#### `ExtendedTime`

24時を超えて表せる時刻です（翌朝1時半を `'25:30:00'` と書くなど）。基準日の0時から数え、`'47:59:59'` まで表せます。深夜にまたがる勤務や営業時間に使います。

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
| `isValid(value)` | `'HH:MM:SS'` の形式で、00:00:00〜47:59:59 の時刻かどうか |
| `toDateTime(extendedTime, date)` | 基準日と組み合わせて日時にする |
| `toTime(extendedTime)` | 24時間で折り返した時刻（`'25:30:00'` なら `'01:30:00'`） |

| 型 | 説明 |
| --- | --- |
| `ExtendedTime.ExtendedTime` | 24時を超えられる時刻（`'25:30:00'`。`'47:59:59'` まで） |
| `ExtendedTime.DurationLike` | `add` に渡す量（`{ hours?, minutes?, seconds?, milliseconds? }`） |
| `ExtendedTime.Fields` | `from` に渡せるオブジェクト（`{ hour, minute?, second? }`） |
| `ExtendedTime.FromTimeOptions` | `fromTime` のオプション（`dayStartHour`） |

#### `DateTime`

タイムゾーンを持たない、時計の表示どおりの日時です。`'YYYY-MM-DDTHH:MM:SS'` の文字列で表します。瞬間と変換するときは `timeZone` を渡します。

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
| `isValid(value)` | `'YYYY-MM-DDTHH:MM:SS'` の形式で、実在する日時かどうか |
| `now(options?)` | 現在の日時 |
| `round(dateTime, options)` | 時・分・秒の単位で丸める（15分単位など） |
| `toCalendarDate(dateTime, options?)` | どの日に入るか（`dayStartHour` で1日の区切りを変えられる） |
| `toDate(dateTime, options?)` | ある場所の時計が示す日時として、`Date`（瞬間）にする |
| `toTime(dateTime)` | 時刻の部分を取り出す |
| `toUtcDate(dateTime)` | UTC の日時として `Date` にする |

| 型 | 説明 |
| --- | --- |
| `DateTime.DateTime` | 時計の表示どおりの日時（`'2026-12-03T20:30:00'`） |
| `DateTime.DurationLike` | `add` に渡す量（`{ years?, months?, weeks?, days?, hours?, minutes?, seconds?, milliseconds? }`） |
| `DateTime.Fields` | `from` に渡せるオブジェクト（`{ year, month, day, hour?, minute?, second? }`） |
| `DateTime.FromOptions` | `from` のオプション（`timeZone`・`offset`） |
| `DateTime.NowOptions` | `now` のオプション（`timeZone`・`smallestUnit`） |

#### `Instant`

時間軸上の一点（瞬間）です。ミリ秒まで含む UTC の ISO 8601 の文字列（`'YYYY-MM-DDTHH:MM:SS.sssZ'`）で表します。

| 関数 | 説明 |
| --- | --- |
| `add(instant, duration)` | 経過時間を足す（負の数で引く） |
| `compare(a, b)` | 2つの瞬間を比べる |
| `from(value, options?)` | 値をチェックして、瞬間にする |
| `isValid(value)` | `'YYYY-MM-DDTHH:MM:SS.sssZ'` の形式で、実在する瞬間かどうか |
| `now()` | 現在の瞬間 |
| `toDate(instant)` | `Date` にする |
| `toDateTime(instant, options?)` | ある場所の時計が示す日時にする（`DateTime.from(i, { timeZone })` と同じ） |
| `toEpochMilliseconds(instant)` | エポック（1970-01-01T00:00:00Z）からのミリ秒にする |

| 型 | 説明 |
| --- | --- |
| `Instant.Instant` | 瞬間（`'2026-12-03T11:30:00.000Z'`） |
| `Instant.DurationLike` | `add` に渡す量（`{ hours?, minutes?, seconds?, milliseconds? }`） |
| `Instant.Fields` | `from` に渡せるオブジェクト（`{ epochMilliseconds }`。Temporal の `Instant` など） |

### くり返す値（月・曜日・月日）

#### `Month`

年を含まない月です。1〜12 の数（1月が 1）で表します。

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

| 型 | 説明 |
| --- | --- |
| `Month.Month` | 月（`1`〜`12` の数） |
| `Month.DurationLike` | `add` に渡す量（`{ months }`） |

#### `DayOfWeek`

曜日です。ISO 8601 の数（月曜日が 1、日曜日が 7）で表します。`from` は日曜日を表す `0` も受け付けます。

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

| 型 | 説明 |
| --- | --- |
| `DayOfWeek.DayOfWeek` | 曜日（ISO 8601。`1` が月曜、`7` が日曜） |
| `DayOfWeek.DurationLike` | `add` に渡す量（`{ days }`） |
| `DayOfWeek.Fields` | `from` に渡せるオブジェクト（日付の `{ year, month, day }`。Temporal の `PlainDate` など） |
| `DayOfWeek.IsWeekendOptions` | `isWeekend` のオプション（`weekend`） |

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

| 型 | 説明 |
| --- | --- |
| `MonthDay.MonthDay` | 月日（`'12-03'`） |
| `MonthDay.Fields` | `from` に渡せるオブジェクト（`{ month, day }`、Temporal の `PlainMonthDay`） |

### 長さと、精度が分からない日付

#### `Duration`

時間の長さです。ミリ秒の整数で表します。1日は24時間として数えます。時刻や日時に足すときは、`Time.add(time, { milliseconds: duration })` のように渡します。

| 関数 | 説明 |
| --- | --- |
| `between(start, end)` | 2つの日付・時刻・日時・瞬間の差（ミリ秒。`end - start`） |
| `compare(a, b)` | 2つの長さを比べる |
| `from(value)` | 数・文字列・オブジェクトをチェックして、長さ（ミリ秒の整数）にする。1ミリ秒より細かい値は切り捨てる |
| `isValid(value)` | 長さ（安全な整数。負の数も可）かどうか |
| `round(duration, options)` | 年〜ミリ秒の単位で丸める（勤務時間を15分単位で切り捨てる、記録を1/100秒単位にするなど）。デフォルトは四捨五入 |
| `toIsoString(duration)` | ISO 8601 の期間の文字列にする（`5400000` なら `'PT1H30M'`、`9580` なら `'PT9.58S'`） |
| `toParts(duration, options?)` | 年・月・週・日・時・分・秒・ミリ秒に分ける（いちばん大きい単位は `largestUnit` で選び、デフォルトは時。`smallestUnit` を渡すと、その単位に丸める） |

| 型 | 説明 |
| --- | --- |
| `Duration.Duration` | 時間の長さ（ミリ秒の整数） |
| `Duration.Fields` | `from` に渡せるオブジェクト（`{ weeks?, days?, hours?, minutes?, seconds?, milliseconds? }`、Temporal の `Duration`） |
| `Duration.LargestUnit` | `toParts` のいちばん大きい単位（`'millisecond'`・`'second'`・`'minute'`・`'hour'`・`'day'`・`'week'`・`'month'`・`'year'`） |
| `Duration.MonthOverflow` | 12か月分になった端数を入れる単位（`'day'`・`'month'`・`'year'`） |
| `Duration.RoundOptions` | `round` のオプション（共通の `RoundOptions` の `unit` に `'millisecond'` と日〜年を足し、`YearMonthOptions` を合わせたもの。日以上の `increment` は `1` だけ） |
| `Duration.SmallestUnit` | `toParts` のいちばん小さい単位（`LargestUnit` と同じ） |
| `Duration.ToPartsOptions` | `toParts` のオプション（`largestUnit`・`smallestUnit`・`roundingMode` と `YearMonthOptions`） |
| `Duration.YearMonthOptions` | 年・月の数え方（`relativeTo`・`daysPerYear`・`daysPerMonth`・`monthOverflow`）。`toParts` と `round` で共通 |
| `Duration.Parts` | `toParts` の結果（`largestUnit` より大きい単位は持たない） |

##### 年と月に分ける

`toParts` の `largestUnit` を `'year'` か `'month'` にすると、年・月に分けます。

```ts
// 契約年数：始まりの日があるので、実際の暦で正確に分ける
const start = CalendarDate.from('2024-10-15');
const contract = Duration.between(start, CalendarDate.from('2027-01-20'));
Duration.toParts(contract, { largestUnit: 'year', relativeTo: start }); // { years: 2, months: 3, days: 5, hours: 0, … }

// 経験年数：始まりの日がないので、1年を365日、1か月を30日とした目安で分ける
const experience = Duration.from({ days: 400 });
Duration.toParts(experience, { largestUnit: 'year' }); // { years: 1, months: 1, days: 5, hours: 0, … }
```

`Duration.between` は終わりの日を含みません。契約期間が「2025年4月1日〜2026年3月31日」のように終わりの日を含むときは、翌日の4月1日までの長さにすると、ちょうど1年になります（`DateRange.getExclusiveEnd` で求められます）。

`Date` や `Instant` は、読む場所によって日付が変わるので、`relativeTo` には渡せません。始まりと終わりの両方を日時に変換してから、差を求めます。

```ts
const createdAt = Instant.from('2026-01-15T17:00:00Z');
const closedAt = Instant.from('2026-04-15T16:00:00Z');
const from = Instant.toDateTime(createdAt, { timeZone: 'America/New_York' }); // Date なら DateTime.fromDate(date, { timeZone })
const to = Instant.toDateTime(closedAt, { timeZone: 'America/New_York' });
Duration.toParts(Duration.between(from, to), { largestUnit: 'month', relativeTo: from }); // { months: 3, days: 0, hours: 0, … }
```

`Instant` のまま差を求めると実際の経過時間になり、夏時間をまたぐこの例では1時間短くなります（2か月30日23時間）。

| オプション | 型 | 説明 |
| --- | --- | --- |
| `relativeTo?` | `CalendarDate \| DateTime` | 長さの始まり。渡すと実際の暦で分け、下の3つは使わない。月ごとの日数を決めるためのものなので、日時を渡しても日付だけを使う |
| `daysPerYear?` | `number` | 1年の日数（1以上。小数も可）。デフォルトは `365` |
| `daysPerMonth?` | `number` | 1か月の日数（1以上。小数も可）。デフォルトは `30` |
| `monthOverflow?` | `MonthOverflow` | 1年に届かないのに12か月分になった端数を、どの単位に入れるか。デフォルトは `'day'` |

1か月を30日とすると12か月は360日なので、1年（365日）との間に5日の差ができます。360〜364日をどう表すかは、次のように選べます。

| 指定 | 90日 | 361日 | 365日 |
| --- | --- | --- | --- |
| なし（`monthOverflow: 'day'`） | 3か月 | 11か月31日 | 1年 |
| `monthOverflow: 'month'` | 3か月 | 12か月1日 | 1年 |
| `monthOverflow: 'year'`（端数の日は捨てる） | 3か月 | 1年 | 1年 |
| `daysPerMonth: 365 / 12`（1年を12等分する） | 2か月29日 | 11か月26日 | 1年 |

##### 丸めて分ける

`toParts` は、何も指定しなければ端数を丸めずに返します。`smallestUnit` を渡すと、その単位に丸めてから分け、それより小さい単位を `0` にします。丸め方は `roundingMode` で選び、デフォルトは切り捨て（`'trunc'`）です。四捨五入するときは `'halfExpand'`、1日でも過ぎたら1か月と数えるような切り上げには `'expand'` を渡します。

```ts
// 2年11か月25日を「3年」に
const joined = CalendarDate.from('2023-04-01');
const tenure = Duration.between(joined, CalendarDate.from('2026-03-26'));
Duration.toParts(tenure, { largestUnit: 'year', smallestUnit: 'month', relativeTo: joined }); // { years: 2, months: 11, days: 0, … }
Duration.toParts(tenure, { largestUnit: 'year', smallestUnit: 'month', roundingMode: 'halfExpand', relativeTo: joined }); // { years: 3, months: 0, days: 0, … }

// 時・分・秒でも同じ
Duration.toParts(5399999, { smallestUnit: 'minute' }); // { hours: 1, minutes: 29, seconds: 0, milliseconds: 0 }
```

丸めた長さそのものが必要なときや、15分単位のような刻みで丸めるときは、`Duration.round` を使います。

年・月の四捨五入は、前後の区切りのちょうど真ん中から切り上げます。30日の月なら15日から、31日の月なら16日から、365日の年なら183日からです。「どの月でも15日以上なら1か月」のように日数が決まっている場合は、丸めずに分けて `days` の値で判断してください。

`smallestUnit` に `largestUnit` より大きい単位は選べません。年・月に分けるときは週を使わないので、`'week'` も選べません（どちらも `RangeError` になります）。

起点なしで `Duration.round` を使って年・月に丸めるときは、年と月で数えます（`largestUnit: 'year'` と同じ）。丸めた結果を `toParts` で分けるときは、`relativeTo` や `monthOverflow` などに同じ値を渡してください。

#### `PartialDate`

年や年月までしか分からない日付です。`'YYYY'`・`'YYYY-MM'`・`'YYYY-MM-DD'` のいずれかで表します（歴史上の出来事の日付や、生まれ年だけが分かっている場合など）。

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

| 型 | 説明 |
| --- | --- |
| `PartialDate.PartialDate` | 精度が分からない日付（`'2026'`・`'2026-12'`・`'2026-12-03'`） |
| `PartialDate.Fields` | `from` に渡せるオブジェクト（`{ year, month?, day? }`） |

### 範囲

#### `DateRange`

日付の範囲です。両端を含む `{ start, end }` で表し、端を `null` にするとその側に限りのない範囲になります。

| 関数 | 説明 |
| --- | --- |
| `compare(a, b)` | 2つの範囲を比べる（始まり、次に終わりの順） |
| `contains(range, value)` | 日付や日時が範囲に入っているか（両端を含む） |
| `countDays(range)` | 日数（両端を含む。12/1〜12/7 なら 7） |
| `equals(a, b)` | 2つの範囲が等しいか（範囲はオブジェクトなので `===` では比べられない） |
| `from(value, options?)` | オブジェクトや ISO 8601 の期間の文字列をチェックして、日付の範囲にする |
| `getExclusiveEnd(range)` | 終わりの翌日（終わりを含めない条件で比べるときに使う） |
| `getIntersection(a, b)` | 2つの範囲が重なる部分 |
| `isValid(value)` | `{ start, end }` の形で、どちらも日付か `null`、かつ `start <= end` か |
| `iterate(range)` | 範囲の日付を1日ずつ順に返す（両端を含む） |
| `overlaps(a, b)` | 2つの範囲に共通の日が1日でもあるか |
| `toDateTimeRange(range)` | 終わりを含まない日時の範囲にする（`DateTimeRange.toDateRange` の逆） |
| `toIsoString(range)` | ISO 8601 の期間の文字列にする（`'2026-12-01/2026-12-07'`） |
| `toYearMonthRange(range, options?)` | 範囲がかかる月の範囲（`2026-04-15`〜`2026-06-10` なら `2026-04`〜`2026-06`） |

| 型 | 説明 |
| --- | --- |
| `DateRange.DateRange` | 日付の範囲（`{ start, end }`。両端を含む。端を `null` にすると限りのない範囲） |
| `DateRange.Bounded` | 必ず両端がある日付の範囲（`Year.getRange` などが返す） |
| `DateRange.Fields` | `from` に渡せるオブジェクト |

#### `YearMonthRange`

年月の範囲です。両端を含む `{ start, end }` で表し、端を `null` にするとその側に限りのない範囲になります。

| 関数 | 説明 |
| --- | --- |
| `compare(a, b)` | 2つの範囲を比べる（始まり、次に終わりの順） |
| `contains(range, value, options?)` | 年月・日付・日時が範囲に入っているか（両端を含む） |
| `countMonths(range)` | 月数（両端を含む。2026-04〜2027-03 なら 12） |
| `equals(a, b)` | 2つの範囲が等しいか（範囲はオブジェクトなので `===` では比べられない） |
| `from(value, options?)` | オブジェクトや ISO 8601 の期間の文字列をチェックして、年月の範囲にする |
| `getExclusiveEnd(range)` | 終わりの翌月（終わりを含めない条件で比べるときに使う） |
| `getIntersection(a, b)` | 2つの範囲が重なる部分 |
| `isValid(value)` | `{ start, end }` の形で、どちらも年月か `null`、かつ `start <= end` か |
| `iterate(range)` | 範囲の年月を1か月ずつ順に返す（両端を含む） |
| `overlaps(a, b)` | 2つの範囲に共通の月が1か月でもあるか |
| `toDateRange(range, options?)` | 日付の範囲にする（`closingDay` を渡すと締め日で区切った期間） |
| `toIsoString(range)` | ISO 8601 の期間の文字列にする（`'2026-04/2027-03'`） |

| 型 | 説明 |
| --- | --- |
| `YearMonthRange.YearMonthRange` | 年月の範囲（`{ start, end }`。両端を含む。端を `null` にすると限りのない範囲） |
| `YearMonthRange.Bounded` | 必ず両端がある年月の範囲（`FiscalYear.getYearMonthRange` などが返す） |
| `YearMonthRange.Fields` | `from` に渡せるオブジェクト |

#### `TimeRange`

毎日くり返す時間帯です。終わりを含まない `{ start, end }` で表します。終わりが始まりと同じか前なら日付をまたぎ（`22:00`〜`02:00`）、同じなら24時間を表します。端が `null` なら、その日の始まり（0時）か終わり（24時）として扱います。

| 関数 | 説明 |
| --- | --- |
| `contains(range, value)` | 時刻（日時ならその時刻の部分）が範囲に入っているか（終わりは含まない） |
| `crossesMidnight(range)` | 日付をまたぐかどうか |
| `equals(a, b)` | 2つの範囲の値が同じか |
| `from(value, options?)` | オブジェクトをチェックして、時刻の範囲にする |
| `getDuration(range)` | 長さ（ミリ秒。22:00〜02:00 なら4時間で 14400000） |
| `isValid(value)` | `{ start, end }` の形で、どちらも時刻か `null` か |
| `iterate(range, step)` | 一定の間隔で時刻を順に返す（終わりは含まない） |
| `overlaps(a, b)` | 2つの範囲が重なるか（端が接しているだけなら重ならない） |
| `toDateTimeRange(range, date)` | 日付を指定して、その日の日時の範囲にする |
| `toExtended(range)` | 終わりが始まりより後になるように、24時を超える時刻で表す（表示用） |

| 型 | 説明 |
| --- | --- |
| `TimeRange.TimeRange` | 毎日くり返す時間帯（`{ start, end }`。終わりは含まず、終わりが始まりと同じか前なら日付をまたぐ） |
| `TimeRange.Extended` | 24時を超える時刻で表した範囲（`toExtended` が返す） |
| `TimeRange.Fields` | `from` に渡せるオブジェクト |
| `TimeRange.Step` | `iterate` の間隔（`{ hours?, minutes?, seconds?, milliseconds? }`）。`Duration` は `milliseconds` で渡す（1000 の倍数だけ） |

#### `DateTimeRange`

日時の範囲です。終わりを含まない `{ start, end }` で表し、端を `null` にするとその側に限りのない範囲になります。

| 関数 | 説明 |
| --- | --- |
| `compare(a, b)` | 2つの範囲を比べる（始まり、次に終わりの順） |
| `contains(range, dateTime)` | 日時が範囲に入っているか（終わりは含まない） |
| `equals(a, b)` | 2つの範囲が等しいか（範囲はオブジェクトなので `===` では比べられない） |
| `from(value, options?)` | オブジェクトや ISO 8601 の期間の文字列をチェックして、日時の範囲にする |
| `getDuration(range)` | 長さ（ミリ秒） |
| `getDurationInTimeRange(range, timeRange)` | 範囲のうち、毎日の時間帯に当たる部分の長さ（ミリ秒）。シフトのうち深夜の時間など |
| `getIntersection(a, b)` | 2つの範囲が重なる部分 |
| `isValid(value)` | `{ start, end }` の形で、どちらも日時か `null`、かつ `start <= end` か |
| `iterate(range, step)` | 一定の間隔で日時を順に返す（終わりは含まない） |
| `overlaps(a, b)` | 2つの範囲が重なるか（予約の重複チェックなど） |
| `splitByDate(range, options?)` | 日ごとに分ける（日別の集計に使う） |
| `toDateRange(range)` | 範囲がかかる日付の範囲（`DateRange.toDateTimeRange` の逆） |
| `toIsoString(range)` | ISO 8601 の期間の文字列にする（`'2026-12-03T20:00:00/2026-12-04T06:00:00'`） |

| 型 | 説明 |
| --- | --- |
| `DateTimeRange.DateTimeRange` | 日時の範囲（`{ start, end }`。終わりを含まない。端を `null` にすると限りのない範囲） |
| `DateTimeRange.Bounded` | 必ず両端がある日時の範囲 |
| `DateTimeRange.Fields` | `from` に渡せるオブジェクト |
| `DateTimeRange.Step` | `iterate` の間隔（`{ weeks?, days?, hours?, minutes?, seconds?, milliseconds? }`）。`Duration` は `milliseconds` で渡す（1000 の倍数だけ） |
| `DateTimeRange.SplitByDateOptions` | `splitByDate` のオプション（`dayStartHour`） |
| `DateTimeRange.DatePart` | `splitByDate` が返す配列の要素（`{ date, range }`） |

## 画面に表示する

このライブラリには、表示用の文字列に整形したり、表示用の文字列を読み取ったりする機能はありません。表示するときは、値を `Intl`（またはほかの整形用ライブラリ）に渡してください。

`Date` で表せる種類（日付・年月・年・時刻・日時・瞬間）は、`toDate` で `Date` にしてから渡します。`Date` で表せない種類（年度・四半期・週番号・24時を超える時刻・精度が分からない日付）は、年や番号などの部分を取り出して文字列を組み立てます。

```ts
const date = CalendarDate.from('2026-12-03');
const options = { month: 'long', day: 'numeric', weekday: 'short' } as const;
new Intl.DateTimeFormat('ja-JP', options).format(CalendarDate.toDate(date)); // '12月3日(木)'
new Intl.DateTimeFormat('en-US', options).format(CalendarDate.toDate(date)); // 'Thu, December 3'

const month = YearMonth.from('2026-12');
new Intl.DateTimeFormat('ja-JP', { year: 'numeric', month: 'long' }).format(YearMonth.toDate(month)); // '2026年12月'

// 和暦
new Intl.DateTimeFormat('ja-JP-u-ca-japanese', { era: 'long', year: 'numeric', month: 'long', day: 'numeric' })
  .format(CalendarDate.toDate(date)); // '令和8年12月3日'

// 「3日前」「昨日」
const relative = new Intl.RelativeTimeFormat('ja-JP', { numeric: 'auto' });
relative.format(CalendarDate.getDaysBetween(date, CalendarDate.from('2026-11-30')), 'day'); // '3 日前'
relative.format(-1, 'day'); // '昨日'

// 長さ
new Intl.DurationFormat('ja-JP', { style: 'long' }).format(Duration.toParts(5400000)); // '1 時間 30 分'
new Intl.DurationFormat('ja-JP', { style: 'digital' }).format(Duration.toParts(5400000)); // '1:30:00'
// 年と月だけを見せる
const { years, months } = Duration.toParts(Duration.from({ days: 400 }), { largestUnit: 'year' });
new Intl.DurationFormat('ja-JP', { style: 'long' }).format({ years, months }); // '1 年 1 か月'
// 24時間を超えても日に繰り上げない
const total = Duration.from({ hours: 100, minutes: 5 });
new Intl.DurationFormat('ja-JP', { style: 'digital' }).format(Duration.toParts(total)); // '100:05:00'（時分秒）
new Intl.DurationFormat('ja-JP', { style: 'digital', secondsDisplay: 'auto' }).format(Duration.toParts(total)); // '100:05'（時分。秒が 0 のとき）
new Intl.DurationFormat('ja-JP', { style: 'long' }).format(Duration.toParts(total)); // '100 時間 5 分'
Duration.toParts(total, { largestUnit: 'day' }); // { days: 4, hours: 4, minutes: 5, seconds: 0, milliseconds: 0 }（日に分けたいとき）
// 時に繰り上げない
const elapsed = Duration.toParts(Duration.from({ minutes: 125, seconds: 30 }), { largestUnit: 'minute' }); // { minutes: 125, seconds: 30, milliseconds: 0 }
new Intl.DurationFormat('ja-JP', { style: 'digital', hoursDisplay: 'auto' }).format(elapsed); // '125:30'
new Intl.DurationFormat('ja-JP', { style: 'long' }).format(elapsed); // '125 分 30 秒'
// 1秒より細かい記録
const record = Duration.toParts(Duration.from('PT9.58S'), { largestUnit: 'second' }); // { seconds: 9, milliseconds: 580 }
new Intl.DurationFormat('ja-JP', { style: 'digital', hoursDisplay: 'auto', fractionalDigits: 2 }).format(record); // '00:09.58'

// Intl にない種類は自分で組み立てる
const quarter = FiscalQuarter.from('2026-Q3');
`${FiscalQuarter.getFiscalYear(quarter)}年度 第${FiscalQuarter.getQuarter(quarter)}四半期`; // '2026年度 第3四半期'
const shift = TimeRange.toExtended(TimeRange.from({ start: '18:00', end: '02:00' }));
`${shift.start.slice(0, 5)}〜${shift.end.slice(0, 5)}`; // '18:00〜26:00'
```

曜日名や月名を表示するには、その曜日（月）に当たる日付が必要です。`Week.toCalendarDate` を使うと簡単に作れます。

```ts
const thursday = Week.toCalendarDate(Week.from('2026-W01'), DayOfWeek.from(4));
new Intl.DateTimeFormat('ja-JP', { weekday: 'long' }).format(CalendarDate.toDate(thursday)); // '木曜日'
```

`Intl` を使うときの注意点:

- Temporal のオブジェクトではなく、`toDate` で変換した `Date` を渡してください。Temporal の `PlainYearMonth` は、デフォルトの暦が ISO 以外の言語・地域（`ja-JP` など）では `RangeError: Mismatched calendars` になります。Temporal の `PlainDate` も、`Date` とは違う結果になることがあります
- `formatRange` は、`ja-JP` で `{ month: 'long', day: 'numeric' }` を指定しても `'12/01～12/07'` と表示されます。また、日付をまたぐ時間帯は両方に日付が付きます。`18:00〜26:00` のように表示したいときは、上の例のように `TimeRange.toExtended` を使って組み立ててください

## `@fringeworks/list-query` と組み合わせる

値はただの文字列と数なので、`createFilter`・`createSort` にそのまま渡せます。

```ts
import { createFilter, createSort } from '@fringeworks/list-query';

const range = DateRange.from('2026-12-01/2026-12-07');

// 日付の列で絞り込む（両端を含む）
items.filter(createFilter({ date: { between: [range.start, range.end] } }));

// 日時の列で絞り込む（終わりの翌日より前）
items.filter(
  createFilter({
    createdAt: { '>=': range.start, '<': DateRange.getExclusiveEnd(range) },
  }),
);

// 片側が開いた範囲や、そのほかの条件は関数で書く
const fromDecember5 = DateRange.from('2026-12-05/..');
items.filter(createFilter({ date: (value) => DateRange.contains(fromDecember5, value) }));

// 並べ替えに比較関数はいらない
items.sort(createSort([{ key: 'date', direction: 'desc' }]));
```

日時の列に `{ createdAt: { '<=': range.end } }` と書くと、12月7日のデータがほとんど抜け落ちます。文字列の比較では、一方がもう一方で始まる場合は長いほうが大きいとみなされるため、`'2026-12-07T10:00:00' <= '2026-12-07'` は `false` になるからです。SQL（`created_at <= '2026-12-07'` は12月7日の0時と比べる）や `Date` でも同じことが起こります。上の例のように、終わりの翌日と比べてください。

## よくある落とし穴と、このライブラリでの避け方

| 落とし穴 | 避け方 |
| --- | --- |
| `Date` の月は 0 から数えるので、`date.getMonth()` をそのまま使うと1か月ずれる | `Month.fromDate(date)` を使います。`Month.from(0)` はエラーになるので、1月を `0` で渡してしまっても気付けます |
| `new Date('2026-12-03')` は UTC として解釈され、`toISOString().slice(0, 10)` で取り出すと UTC の日付になる | 日付は `CalendarDate` の文字列のまま持ちます。`Date` からローカルの日付を取り出すときは `CalendarDate.fromDate(date)` を使います |
| `Date` を JSON にすると UTC の文字列になり、受け取った側で日付がずれる | `CalendarDate` や `DateTime` の文字列で送ります。タイムゾーンを持たないので、ずれません |
| 1月31日の1か月後はいつか | `CalendarDate.add` は、その月にない日は月末にそろえます（`'2026-02-28'`）。締め日を `31` にした場合も、短い月では月末が締め日になります |
| 範囲の終わりの日を含めるかどうか | 日付と年月の範囲は両端を含みます。終わりを含めない条件で比べたいときは `getExclusiveEnd` を使います。日時と時刻の範囲は、終わりを含みません |
| 日時と日付をそのまま比べてしまう（`'2026-12-31T10:00' <= '2026-12-31'` は `false`） | 先に `DateTime.toCalendarDate` で日付にするか、終わりの翌日と比べます |
| 日付をまたぐ時間帯（22:00〜翌2:00）や、24時を超える時刻（25:00） | 日付をまたぐ範囲は `TimeRange` で、`'25:00:00'` のような時刻は `ExtendedTime` で扱えます |
| 0時ではなく、朝5時に日付が変わる営業日 | `now`・`from`・`DateTime.toCalendarDate`・`DateTimeRange.splitByDate` に `dayStartHour: 5` を渡します |
| 2月29日生まれの人の年齢 | `CalendarDate.getYearsBetween` で満年齢を計算できます。うるう年以外の年は2月28日を誕生日として数えます。`getNextMonthDay` では `leapDay` で扱いを選べます |
| 1月始まりではない年度 | `FiscalYear`・`FiscalQuarter` に `startMonth`・`naming` を渡します |
| 夏時間 | `DateTime` は時計の表示どおりの値なので、1日足せば必ず同じ時刻になります。`DateTime.toDate` は、夏時間の切り替えで存在しない時刻を後ろにずらします（2:30 は 3:30 になる） |

## date-fns や `Date` からの移行

`Date` を受け取ったらすぐに値に変換し、計算は値のまま行って、ほかのライブラリが `Date` を必要とするところでだけ `toDate` で戻してください。`Date` のまま計算したい場合は date-fns が適しているので、同じ機能はこのライブラリには用意していません。

| date-fns | このライブラリ |
| --- | --- |
| `parseISO('2026-12-03')` | `CalendarDate.from('2026-12-03')`（日時は `DateTime.from`） |
| `isValid(date)` | `CalendarDate.isValid(value)` |
| `format(date, ...)` | `CalendarDate.toDate(date)` を `Intl.DateTimeFormat` に渡す（[画面に表示する](#画面に表示する)を参照） |
| `startOfDay(date)` | `CalendarDate.fromDate(date)`（日付そのもの） |
| `addDays(date, 1)`・`subDays(date, 1)` | `CalendarDate.add(date, { days: 1 })`・`CalendarDate.add(date, { days: -1 })` |
| `addWeeks`・`addMonths`・`addYears` | `CalendarDate.add(date, { weeks })`・`{ months }`・`{ years }` |
| `addHours`・`addMinutes` | `DateTime.add(dateTime, { hours })`・`{ minutes }` |
| `differenceInCalendarDays(b, a)` | `CalendarDate.getDaysBetween(a, b)` |
| `differenceInCalendarMonths(b, a)` | `YearMonth.getMonthsBetween(CalendarDate.toYearMonth(a), CalendarDate.toYearMonth(b))` |
| `differenceInYears(b, a)` | `CalendarDate.getYearsBetween(a, b)` |
| `differenceInMinutes(b, a)` | `DateTime.getMinutesBetween(a, b)` |
| `differenceInCalendarISOWeeks(b, a)` | `Week.getWeeksBetween(CalendarDate.toWeek(a), CalendarDate.toWeek(b))` |
| `isSameDay(a, b)` | `CalendarDate.fromDate(a) === CalendarDate.fromDate(b)` |
| `isSameMonth(a, b)` | `CalendarDate.toYearMonth(a) === CalendarDate.toYearMonth(b)` |
| `isBefore(a, b)`・`compareAsc` | `a < b`・`CalendarDate.compare` |
| `startOfMonth(date)`・`endOfMonth(date)` | `CalendarDate.getStartOfMonth(date)`・`YearMonth.getRange(CalendarDate.toYearMonth(date)).end` |
| `startOfWeek(date, { weekStartsOn: 1 })` | `CalendarDate.getStartOfWeek(date, { weekStartsOn: 1 })` |
| `getDay(date)` | `CalendarDate.getDayOfWeek(date)`（日曜日は `7`） |
| `getISOWeek(date)` | `Week.getWeek(CalendarDate.toWeek(date))` |
| `getQuarter(date)` | `YearMonth.getQuarter(CalendarDate.toYearMonth(date), { startMonth: 1 })`（暦どおりの四半期。デフォルトは4月始まりの年度で数える） |
| `getDaysInMonth(date)` | `YearMonth.getDaysInMonth(CalendarDate.toYearMonth(date))` |
| `isLeapYear(date)` | `Year.isLeapYear(CalendarDate.getYear(date))` |
| `isWeekend(date)` | `DayOfWeek.isWeekend(CalendarDate.getDayOfWeek(date))` |
| `nextMonday(date)` | `CalendarDate.getNextDayOfWeek(date, DayOfWeek.from(1))` |
| `eachDayOfInterval({ start, end })` | `DateRange.iterate(range)` |
| `eachMonthOfInterval({ start, end })` | `YearMonthRange.iterate(range)` |
| `isWithinInterval(date, interval)` | `DateRange.contains(range, date)` |
| `areIntervalsOverlapping(a, b)` | `DateRange.overlaps(a, b)`・`DateTimeRange.overlaps(a, b)` |
| `getOverlappingDaysInIntervals(a, b)` | `DateRange.countDays(DateRange.getIntersection(a, b))`（先に `undefined` でないことを確かめる） |
| `roundToNearestMinutes(date, { nearestTo: 15 })` | `DateTime.round(dateTime, { unit: 'minute', increment: 15 })` |
| `intervalToDuration`・`formatDuration` | `Duration.between`・`Duration.toParts` と `Intl.DurationFormat` |
| `formatDistance`・`formatRelative` | `CalendarDate.getDaysBetween` と `Intl.RelativeTimeFormat` |

## ライセンス

MIT
