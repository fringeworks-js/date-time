# @fringeworks/date-time

`@fringeworks/date-time` is a library some will find handy, for handling dates, times, months, fiscal years, and other calendar values as plain strings and numbers, free from time zone pitfalls.

**[日本語のREADMEはこちら](./README.ja.md)**

## Features

- **Values are plain strings and numbers**: a date is `'2026-12-03'`, a month is `'2026-12'`, a year is `2026`. They work with `===`, `sort`, JSON, IndexedDB, `structuredClone`, and the `value` of HTML inputs as they are
- **No time zone where none is needed**: a date has no time and no time zone, so it never turns into the previous day on another machine. Time zones appear only where an instant is converted
- **Functions grouped by the kind of value**: `CalendarDate.add`, `YearMonth.getRange`, `FiscalYear.contains`, and so on, so your editor's completion shows what each kind can do
- **The kinds that business apps need**: fiscal years and quarters, billing months with a closing day, ISO weeks, times past 24:00, time ranges that cross midnight, and dates of unknown precision
- **Typed with branded types**: a `CalendarDate` and a `YearMonth` are both strings at run time, but TypeScript keeps them apart
- **Runs anywhere**: no dependencies; uses only the ECMAScript standard and `Intl`

## Installation

```bash
npm install @fringeworks/date-time
```

## Usage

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
CalendarDate.getDayOfWeek(date); // 4 (Thursday)

const month = CalendarDate.toYearMonth(date); // '2026-12'
YearMonth.getRange(month); // { start: '2026-12-01', end: '2026-12-31' }
YearMonth.getRange(month, { closingDay: 20 }); // { start: '2026-11-21', end: '2026-12-20' }

FiscalYear.fromDate(new Date(2027, 0, 15)); // 2026 (April to March by default)

const week = DateRange.from('2026-12-01/2026-12-07');
DateRange.countDays(week); // 7
DateRange.getExclusiveEnd(week); // '2026-12-08'
```

## Concepts

### Values

Each kind of value is a string in an ISO 8601 form, or a number where no string form exists.

To pick a type, find what you want to represent in the table below. Each type name links to its API section.

| What you want to represent | Type | Example |
| --- | --- | --- |
| **Dates and months** | | |
| A date without a time, such as a due date or a birthday | [`CalendarDate`](#calendardate) | `'2026-12-03'` |
| A billing month or a monthly total (including months split by a closing day) | [`YearMonth`](#yearmonth) | `'2026-12'` |
| A year | [`Year`](#year) | `2026` |
| A weekly total (ISO weeks, starting on Monday) | [`Week`](#week) | `'2026-W49'` |
| **Fiscal years and quarters** | | |
| A fiscal year (starting in April, for example) | [`FiscalYear`](#fiscalyear) | `2026` |
| A quarter of a fiscal year, such as Q3 of fiscal 2026 | [`FiscalQuarter`](#fiscalquarter) | `'2026-Q3'` |
| A quarter number without a year | [`Quarter`](#quarter) | `3` |
| **Times and date-times** | | |
| A time without a date, such as an opening time | [`Time`](#time) | `'20:30:00'` |
| A time past 24:00, such as the end of a night shift | [`ExtendedTime`](#extendedtime) | `'25:30:00'` |
| A date and time set by the local clock, such as a meeting or a booking | [`DateTime`](#datetime) | `'2026-12-03T20:30:00'` |
| The moment something happened, such as a creation time or a log entry | [`Instant`](#instant) | `'2026-12-03T11:30:00.000Z'` |
| **Repeating values** | | |
| A month without a year, as in "every December" | [`Month`](#month) | `12` |
| A day of the week, such as a regular closing day | [`DayOfWeek`](#dayofweek) | `4` (Thursday) |
| A month and day that comes every year, such as an anniversary reminder | [`MonthDay`](#monthday) | `'12-03'` |
| **Durations and partial dates** | | |
| A length of time, such as hours worked or a contract term | [`Duration`](#duration) | `5400000` (milliseconds) |
| A date known only to the year or month | [`PartialDate`](#partialdate) | `'2026'`, `'2026-12'`, `'2026-12-03'` |
| **Ranges** | | |
| A range of dates, such as a booking or validity period (both ends included) | [`DateRange`](#daterange) | `{ start, end }` |
| A range of months, as in "April to the next March" | [`YearMonthRange`](#yearmonthrange) | `{ start, end }` |
| A time slot that repeats every day, such as opening hours | [`TimeRange`](#timerange) | `{ start, end }` |
| A range of date-times, such as a rental period (end excluded) | [`DateTimeRange`](#datetimerange) | `{ start, end }` |

Some choices are hard to make from the table alone. For each pair below, here is what each type represents and how to choose.

**`DateTime` and `Instant` (date-times)**

- `DateTime` is a date and time as shown on a clock. It has no time zone, so it suits events and bookings set by the local clock, such as "at 20:30 on December 3 in the Tokyo office".
- `Instant` is a single moment, the same everywhere in the world. It is stored in UTC, so it suits creation times, log entries, and timestamps exchanged with other systems. Convert it to the viewer's local time when you display it. It keeps milliseconds, so use it as well for elapsed times finer than a second, such as the interval between log entries (`DateTime` goes down to seconds and drops milliseconds).
- How to choose: use `DateTime` for a future event where the local clock time matters, and `Instant` for a record of something that has happened.

**`CalendarDate` and `DateTime` (dates)**

- `CalendarDate` is a date without a time. Use it for values where only the date matters, such as due dates, birthdays, and holidays.
- `DateTime` is a date combined with a time. Use it when the time matters too.
- How to choose: if the time of day means nothing, use `CalendarDate`. Storing a date as midnight in a `DateTime` (`'2026-12-03T00:00:00'`) invites off-by-one-day errors, for example when it is converted to an instant and lands on the previous day.

**`CalendarDate` and `MonthDay` (birthdays and anniversaries)**

- `CalendarDate` is a date with a year. Store a birth date (`'1990-12-03'`) as a `CalendarDate`; it also works for calculating ages (`CalendarDate.getYearsBetween`).
- `MonthDay` is a month and day without a year (`'12-03'`). It represents a day that comes back every year, as in "every December 3".
- How to choose: use `CalendarDate` to record the day itself, and `MonthDay` for the month and day used in yearly reminders or displays. `MonthDay.fromCalendarDate` takes the month and day out of a birth date.

**`Year` and `FiscalYear` (years)**

- `Year` is a calendar year, January to December.
- `FiscalYear` is a fiscal year. It is counted from the month the fiscal year starts (April by default), so by default fiscal 2026 runs from April 2026 to March 2027.
- How to choose: for work divided by fiscal years, such as accounting, budgets, or school years, use `FiscalYear`. Both are numbers, so the value alone can't tell them apart; keep them apart with variable names and types.

**`Quarter` and `FiscalQuarter` (quarters)**

- `Quarter` is a quarter number without a year (`1` to `4`). Use it when no year is involved, as in "the third quarter of every year".
- `FiscalQuarter` is a quarter with its fiscal year (`'2026-Q3'`). Use it to point to a specific three months, as in "the third quarter of fiscal 2026".
- How to choose: for a quarter of a specific fiscal year, use `FiscalQuarter`. Both follow the fiscal year definition (starting in April by default), so the first quarter is April to June. To make January to March the first quarter, pass `startMonth: 1`.

**`Time` and `ExtendedTime` (times)**

- `Time` is a time from 00:00:00 to 23:59:59. Use it for times that fit within one day, such as an opening time or an alarm.
- `ExtendedTime` is a time that can go past 24:00. Writing the end of a shift from 22:00 to 2:00 the next morning as `'26:00:00'`, it treats a time after midnight as part of the previous day.
- How to choose: if night shifts or opening hours that cross midnight should belong to the previous day, use `ExtendedTime`. With `Time`, the end (`'02:00:00'`) comes before the start (`'22:00:00'`), so comparing and sorting need special cases.

**`Duration` (lengths of time)**

- `Duration` is a length counted in milliseconds. Use it for lengths expressed in weeks, days, hours, minutes, seconds, and milliseconds, such as hours worked, travel time, race times, or "3 days later". A day counts as 24 hours. Lengths over 24 hours are not carried into days, so "100 hours 5 minutes" stays in hours, minutes, and seconds (`Duration.toParts` splits into days or weeks only when you pass `largestUnit`). For lengths that are not carried into hours either, such as a match clock of "125 minutes 30 seconds" or a 142-minute movie, pass `'minute'` as `largestUnit`. For lengths that only go down to minutes, such as hours worked, round them to minutes with `Duration.round` and leave the seconds out when displaying.
- Lengths you show in years and months, such as a contract term or years of experience, are also a `Duration`. Split them when you display them, by passing `'year'` or `'month'` as `largestUnit` of `Duration.toParts`. If you know the start date, pass it as `relativeTo` to split by the actual calendar. Without it, the result is an estimate that counts 365 days as a year and 30 days as a month (see [Splitting into years and months](#splitting-into-years-and-months)).
- To move a date by months, as in "3 months later", do not make a `Duration`; write `CalendarDate.add(date, { months: 3 })`. A month has 28 to 31 days, so `Duration.from({ months: 3 })` throws an error.

Strings of the same kind sort in time order, so `<`, `===`, and `Array#sort` work without a comparison function. Ranges are plain objects; compare them with `equals`.

Each kind is exported both as a namespace of functions and as a type of the same name:

```ts
import { CalendarDate, YearMonth } from '@fringeworks/date-time';

const due: CalendarDate = CalendarDate.from('2026-12-03');
const months: YearMonth[] = [...YearMonth.iterate(YearMonth.from('2026-04'), YearMonth.from('2027-03'))];
```

Each namespace can also be imported from its own path, such as `@fringeworks/date-time/CalendarDate`.

### Validating values from outside

The types are branded, so a plain string cannot be passed where a `CalendarDate` is expected. Values that come from outside the program, such as API responses, JSON, URL parameters, and form inputs, go through `from` (which throws a `RangeError`) or `isValid` (a type guard).

```ts
CalendarDate.from('2026-12-03'); // '2026-12-03'
CalendarDate.from('2026-12-03T20:30:00'); // '2026-12-03' (the date part)
CalendarDate.from({ year: 2026, month: 12, day: 3 }); // also takes a Temporal PlainDate
CalendarDate.from('2026/12/03'); // RangeError: display forms are not accepted

if (CalendarDate.isValid(input)) {
  // input is a CalendarDate here
}
```

Strings with `Z` or an offset are rejected unless you say where to read them, because the date depends on the place:

```ts
CalendarDate.from('2026-12-03T16:00:00Z'); // RangeError
CalendarDate.from('2026-12-03T16:00:00Z', { timeZone: 'Asia/Tokyo' }); // '2026-12-04'
```

Functions that take a value trust its type. A number-typed value (`Year`, `Month`, `Duration`, and so on) is checked when it is used, because a number cannot carry a brand.

### Shared options

| Option | Used by | Meaning |
| --- | --- | --- |
| `timeZone` | `now`, `from`, conversions with `Date` and instants | The IANA time zone name to read in (the local time zone if omitted) |
| `dayStartHour` | `now`, `from`, `DateTime.toCalendarDate`, and others | The hour a day starts (0 to 23). With `5`, 2:30 a.m. belongs to the previous day |
| `closingDay` | `YearMonth`, `CalendarDate.toYearMonth`, ranges | The closing day of a billing period (1 to 31, or `'last'`). With `20`, December is 11/21 to 12/20 |
| `startMonth`, `naming` | `FiscalYear`, `FiscalQuarter`, `YearMonth.getFiscalYear`, and others | The first month of a fiscal year (default `4`), and whether it is named by the starting year (default) or the ending year |
| `weekStartsOn` | `CalendarDate.getStartOfWeek`, `YearMonth.getWeeks`, `DayOfWeek.list`, and others | The first day of a week (default Sunday; `Week` always follows ISO 8601 and starts on Monday) |

A fiscal-year definition is meant to be kept as one constant and passed around:

```ts
const fiscal = { startMonth: 10, naming: 'endYear' } as const;
FiscalYear.fromDate(new Date(2026, 9, 1), fiscal); // 2027
FiscalYear.getRange(FiscalYear.from(2027), fiscal); // { start: '2026-10-01', end: '2027-09-30' }
```

### Converting with `Date`

`fromDate` and `toDate` read and make a `Date` in the local time zone; `fromUtcDate` and `toUtcDate` use UTC. Convert a `Date` to a value as soon as you receive it, and convert back only when another library needs a `Date`.

```ts
CalendarDate.fromDate(new Date()); // today's local date
CalendarDate.toDate(CalendarDate.from('2026-12-03')); // local midnight of December 3
DateTime.toDate(DateTime.from('2026-12-03T20:30'), { timeZone: 'America/New_York' }); // that wall-clock time in New York
```

### Open ranges

`DateRange`, `YearMonthRange`, and `DateTimeRange` take `null` for an open end (`{ start: '2026-12-01', end: null }` is "from December 1"). `contains`, `overlaps`, and `getIntersection` work with open ranges; functions that need both ends, such as `countDays` and `iterate`, throw a `RangeError`. Functions that return a range with both ends, such as `YearMonth.getRange`, return the `Bounded` type, so you do not have to check for `null`.

## API

The tables list each function with its arguments. The JSDoc shown in your editor describes each argument and option in detail.

### Shared option types

These types are exported from the package root.

| Type | Description |
| --- | --- |
| `FiscalYearOptions` | `{ startMonth?, naming? }`: the definition of a fiscal year |
| `ClosingDayOptions` | `{ closingDay? }`: the closing day of a billing period |
| `DayBoundaryOptions` | `{ timeZone?, dayStartHour? }`: which day it is, for `now` |
| `ParseOptions` | `{ timeZone?, offset?, dayStartHour? }`: how `from` reads date-time strings |
| `TimeZoneOptions` | `{ timeZone? }` |
| `WeekStartOptions` | `{ weekStartsOn? }` |
| `MonthStartOptions` | `{ startMonth? }`: the first month when ordering months |
| `InclusiveOptions` | `{ inclusive? }`: whether "next" and "previous" include the given date |
| `LeapDayOptions` | `{ leapDay? }`: where February 29 goes in a common year (`'feb28'` or `'mar1'`) |
| `RoundOptions`, `RoundingMode` | `{ unit, increment?, mode? }`: how `round` rounds |

### Dates and months

#### `CalendarDate`

A date without a time or a time zone, as `'YYYY-MM-DD'`.

| Function | Description |
| --- | --- |
| `add(date, duration)` | Adds years, months, weeks, and days to a date (negative numbers subtract) |
| `compare(a, b)` | Compares two dates |
| `from(value, options?)` | Validates a string or an object and makes a date |
| `fromDate(date)` | The local date of a `Date` |
| `fromUtcDate(date)` | The UTC date of a `Date` |
| `getDayOfMonth(date)` | The day of the month |
| `getDayOfWeek(date)` | The day of the week |
| `getDaysBetween(start, end)` | The difference in days (`end - start`) |
| `getMonth(date)` | The month number |
| `getNextDayOfWeek(date, dayOfWeek, options?)` | The next date on that day of the week ("next Monday") |
| `getNextMonthDay(date, monthDay, options?)` | The next date on that month-day ("next birthday") |
| `getPreviousDayOfWeek(date, dayOfWeek, options?)` | The previous date on that day of the week ("last Monday") |
| `getPreviousMonthDay(date, monthDay, options?)` | The previous date on that month-day ("last birthday") |
| `getStartOfMonth(date)` | The first day of the date's month |
| `getStartOfWeek(date, options?)` | The first day of the date's week |
| `getYear(date)` | The year number |
| `getYearsBetween(start, end)` | Full years from `start` to `end` (ages, years of service) |
| `isValid(value)` | Whether the value is a date in the stored form (`'YYYY-MM-DD'`) that exists |
| `iterate(start, end)` | Yields the dates between two dates, one day at a time (both ends included) |
| `now(options?)` | Today's date |
| `toDate(date)` | A local `Date` at midnight of the date |
| `toDateTime(date, time)` | Combines the date with a time into a date-time (same as `Time.toDateTime(time, date)`) |
| `toMonthDay(date)` | The month-day of the date (same as `MonthDay.fromCalendarDate`) |
| `toUtcDate(date)` | A UTC `Date` at midnight of the date |
| `toWeek(date)` | The ISO week of the date (`'2026-W49'`) |
| `toYearMonth(date, options?)` | The month the date belongs to (`closingDay` gives the billing month) |

| Type | Description |
| --- | --- |
| `CalendarDate.CalendarDate` | A date (`'2026-12-03'`) |
| `CalendarDate.DurationLike` | The amount `add` takes (`{ years?, months?, weeks?, days? }`) |
| `CalendarDate.Fields` | The object `from` takes (`{ year, month, day }`) |
| `CalendarDate.MonthDaySearchOptions` | Options of `getNextMonthDay` and `getPreviousMonthDay` (`inclusive`, `leapDay`) |

#### `YearMonth`

A month of a year, as `'YYYY-MM'`. Options take a `closingDay` for billing periods.

| Function | Description |
| --- | --- |
| `add(yearMonth, duration)` | Adds years and months (negative numbers subtract) |
| `compare(a, b)` | Compares two year-months |
| `contains(yearMonth, value, options?)` | Whether a date, date-time, or year-month is in the month (`closingDay` gives the billing month) |
| `from(value, options?)` | Validates a string or an object and makes a year-month |
| `fromCalendarDate(date, options?)` | The month a date belongs to |
| `fromDate(date)` | The month of a `Date`, read locally |
| `fromUtcDate(date)` | The month of a `Date`, read in UTC |
| `getDaysInMonth(yearMonth)` | The number of days in the month |
| `getFiscalMonth(yearMonth, options?)` | Which month of the fiscal year |
| `getFiscalYear(yearMonth, options?)` | The fiscal year |
| `getMonth(yearMonth)` | The month number |
| `getMonthsBetween(start, end)` | The difference in months (`end - start`) |
| `getQuarter(yearMonth, options?)` | Which quarter of the fiscal year |
| `getRange(yearMonth, options?)` | The date range of the month (both ends included; `closingDay` gives the billing period) |
| `getWeeks(yearMonth, options?)` | The weeks of the month's calendar (the rows of a calendar view) |
| `getYear(yearMonth)` | The year number |
| `isValid(value)` | Whether the value is a year-month in the stored form (`'YYYY-MM'`) |
| `iterate(start, end)` | Yields the year-months between two year-months (both ends included) |
| `now(options?)` | The current year-month |
| `toCalendarDate(yearMonth, day)` | The date of a day in the month |
| `toDate(yearMonth)` | A local `Date` at midnight of the first day |
| `toFiscalQuarter(yearMonth, options?)` | The quarter the year-month belongs to (`'2026-Q1'`) |
| `toUtcDate(yearMonth)` | A UTC `Date` at midnight of the first day |

| Type | Description |
| --- | --- |
| `YearMonth.YearMonth` | A year-month (`'2026-12'`) |
| `YearMonth.DurationLike` | The amount `add` takes (`{ years?, months? }`) |
| `YearMonth.Fields` | The object `from` takes (`{ year, month }`) |
| `YearMonth.GetWeeksOptions` | Options of `getWeeks` (`weekStartsOn`, `outsideDays`) |

#### `Year`

A year, as a number from 1 to 9999.

| Function | Description |
| --- | --- |
| `add(year, duration)` | Adds years (negative numbers subtract) |
| `compare(a, b)` | Compares two years |
| `contains(year, value)` | Whether a date, date-time, or year-month is in the year |
| `from(value, options?)` | Validates a number or a string and makes a year |
| `fromDate(date)` | The local year of a `Date` |
| `fromUtcDate(date)` | The UTC year of a `Date` |
| `getDaysInYear(year)` | The number of days in the year |
| `getRange(year)` | The date range of the year (January 1 to December 31) |
| `isLeapYear(year)` | Whether the year is a leap year |
| `isValid(value)` | Whether the value is a year (an integer from 1 to 9999) |
| `now(options?)` | The current year |
| `toCalendarDate(year, monthDay, options?)` | The date of a month-day in the year (same as `MonthDay.toCalendarDate(monthDay, year)`) |
| `toDate(year)` | A local `Date` at midnight of January 1 |
| `toUtcDate(year)` | A UTC `Date` at midnight of January 1 |
| `toYearMonth(year, month)` | The year-month of a month in the year |

| Type | Description |
| --- | --- |
| `Year.Year` | A year (a number, `2026`) |
| `Year.DurationLike` | The amount `add` takes (`{ years }`) |

#### `Week`

An ISO 8601 week (Monday to Sunday), as `'YYYY-Www'`.

| Function | Description |
| --- | --- |
| `add(week, duration)` | Adds weeks (negative numbers subtract) |
| `compare(a, b)` | Compares two weeks |
| `contains(week, value)` | Whether a date or date-time is in the week |
| `from(value, options?)` | Validates a string or an object and makes a week |
| `fromCalendarDate(date)` | The week a date belongs to |
| `fromDate(date)` | The week of a `Date`, read locally |
| `fromUtcDate(date)` | The week of a `Date`, read in UTC |
| `getRange(week)` | The date range of the week (Monday to Sunday, both ends included) |
| `getWeek(week)` | The week number |
| `getWeekYear(week)` | The week-numbering year |
| `getWeeksBetween(start, end)` | The difference in weeks (`end - start`) |
| `getWeeksInYear(weekYear)` | The number of ISO weeks in a week-numbering year |
| `isValid(value)` | Whether the value is a week in the stored form (`'YYYY-Www'`) that exists in that year |
| `iterate(start, end)` | Yields the weeks between two weeks (both ends included) |
| `now(options?)` | The current ISO week |
| `toCalendarDate(week, dayOfWeek)` | The date of a day of the week in the week |
| `toDate(week)` | A local `Date` at midnight of the week's Monday |
| `toUtcDate(week)` | A UTC `Date` at midnight of the week's Monday |

| Type | Description |
| --- | --- |
| `Week.Week` | An ISO week (`'2026-W49'`) |
| `Week.DurationLike` | The amount `add` takes (`{ weeks }`) |
| `Week.Fields` | The object `from` takes (`{ weekYear, week }`, or a date `{ year, month, day }`) |

### Fiscal years and quarters

#### `FiscalYear`

A fiscal year, as a number. The definition (`startMonth`, `naming`) is passed as an option; the default starts in April and is named by the starting year.

| Function | Description |
| --- | --- |
| `add(fiscalYear, duration)` | Adds years (negative numbers subtract) |
| `compare(a, b)` | Compares two fiscal years |
| `contains(fiscalYear, value, options?)` | Whether a date, date-time, or year-month is in the fiscal year |
| `from(value, options?)` | Validates a number or a string and makes a fiscal year |
| `fromDate(date, options?)` | The fiscal year of a `Date`, read locally |
| `fromUtcDate(date, options?)` | The fiscal year of a `Date`, read in UTC |
| `getRange(fiscalYear, options?)` | The date range of the fiscal year (both ends included) |
| `getYearMonthRange(fiscalYear, options?)` | The year-month range of the fiscal year (both ends included) |
| `isValid(value)` | Whether the value is a fiscal year (an integer from 1 to 9999) |
| `now(options?)` | The current fiscal year |
| `toFiscalQuarter(fiscalYear, quarter)` | The quarter with that number in the fiscal year (`'2026-Q1'`) |
| `toYearMonth(fiscalYear, fiscalMonth, options?)` | The year-month of the nth month of the fiscal year (month 1 of FY2026 starting in April is `2026-04`) |

| Type | Description |
| --- | --- |
| `FiscalYear.FiscalYear` | A fiscal year (a number, `2026`) |
| `FiscalYear.DurationLike` | The amount `add` takes (`{ years }`) |

#### `FiscalQuarter`

A quarter of a fiscal year, as `'YYYY-Qn'`. The year part is the fiscal year, so by default `'2026-Q1'` is April to June 2026.

| Function | Description |
| --- | --- |
| `add(fiscalQuarter, duration)` | Adds years and quarters (negative numbers subtract) |
| `compare(a, b)` | Compares two quarters |
| `contains(fiscalQuarter, value, options?)` | Whether a date, date-time, or year-month is in the quarter |
| `from(value, options?)` | Validates a string or an object and makes a quarter |
| `fromDate(date, options?)` | The quarter of a `Date`, read locally |
| `fromUtcDate(date, options?)` | The quarter of a `Date`, read in UTC |
| `fromYearMonth(yearMonth, options?)` | The quarter a year-month belongs to |
| `getFiscalYear(fiscalQuarter)` | The fiscal year of the quarter |
| `getQuarter(fiscalQuarter)` | The quarter number |
| `getQuartersBetween(start, end)` | The difference in quarters (`end - start`) |
| `getRange(fiscalQuarter, options?)` | The date range of the quarter (both ends included) |
| `getYearMonthRange(fiscalQuarter, options?)` | The year-month range of the quarter (both ends included) |
| `isValid(value)` | Whether the value is a quarter in the stored form (`'YYYY-Qn'`) |
| `iterate(start, end)` | Yields the quarters between two quarters (both ends included) |
| `now(options?)` | The current quarter |

| Type | Description |
| --- | --- |
| `FiscalQuarter.FiscalQuarter` | A quarter of a fiscal year (`'2026-Q1'`) |
| `FiscalQuarter.DurationLike` | The amount `add` takes (`{ years?, quarters? }`) |
| `FiscalQuarter.Fields` | The object `from` takes (`{ fiscalYear, quarter }`) |

#### `Quarter`

A quarter number, from 1 to 4.

| Function | Description |
| --- | --- |
| `getMonths(quarter, options?)` | The months in the quarter |
| `isValid(value)` | Whether the value is a quarter number (an integer from 1 to 4) |

| Type | Description |
| --- | --- |
| `Quarter.Quarter` | A quarter number (`1` to `4`) |

### Times and date-times

#### `Time`

A time of day, as `'HH:MM:SS'` (to the second).

| Function | Description |
| --- | --- |
| `add(time, duration)` | Adds hours, minutes, seconds, and milliseconds, wrapping at 24 hours (negative numbers subtract; a fraction of a second in the result is dropped) |
| `compare(a, b)` | Compares two times |
| `from(value, options?)` | Validates a string or an object and makes a time |
| `fromDate(date)` | The local time of a `Date` |
| `fromUtcDate(date)` | The UTC time of a `Date` |
| `getHour(time)` | The hour |
| `getMinute(time)` | The minute |
| `getMinutesBetween(start, end)` | The difference in minutes (`end - start`) |
| `getSecond(time)` | The second |
| `isValid(value)` | Whether the value is a time in the stored form (`'HH:MM:SS'`) from 00:00:00 to 23:59:59 |
| `now(options?)` | The current time |
| `round(time, options)` | Rounds to an increment of hours, minutes, or seconds (reservation slots, the `step` of an input) |
| `toDate(time, date?)` | A local `Date` |
| `toDateTime(time, date)` | Combines the time with a date into a date-time (same as `CalendarDate.toDateTime(date, time)`) |
| `toUtcDate(time, date?)` | A UTC `Date` |

| Type | Description |
| --- | --- |
| `Time.Time` | A time of day (`'20:30:00'`) |
| `Time.DurationLike` | The amount `add` takes (`{ hours?, minutes?, seconds?, milliseconds? }`) |
| `Time.Fields` | The object `from` takes (`{ hour, minute?, second? }`) |
| `Time.FromOptions` | Options of `from` (`timeZone`, `offset`) |
| `Time.NowOptions` | Options of `now` (`timeZone`, `smallestUnit`) |

#### `ExtendedTime`

A time that goes past 24:00, such as `'25:30:00'` for 1:30 the next morning, counted from midnight of a base date (up to `'47:59:59'`). Used for late-night shifts and business days that end after midnight.

| Function | Description |
| --- | --- |
| `add(extendedTime, duration)` | Adds hours, minutes, seconds, and milliseconds (negative numbers subtract; a fraction of a second in the result is dropped) |
| `compare(a, b)` | Compares two extended times |
| `from(value)` | Validates a string or an object and makes an extended time |
| `fromDateTime(dateTime, date)` | A date-time as the time counted from midnight of a base date |
| `fromTime(time, options?)` | A time, adding 24 hours if it is before the start of the day (`dayStartHour`) |
| `getDayOffset(extendedTime)` | How many days after the base date (`'25:30:00'` is 1, `'23:00:00'` is 0) |
| `getHour(extendedTime)` | The hour |
| `getMinute(extendedTime)` | The minute |
| `getSecond(extendedTime)` | The second |
| `isValid(value)` | Whether the value is a time in the stored form (`'HH:MM:SS'`) from 00:00:00 to 47:59:59 |
| `toDateTime(extendedTime, date)` | Combines with a base date into a date-time |
| `toTime(extendedTime)` | The time wrapped at 24 hours (`'25:30:00'` is `'01:30:00'`) |

| Type | Description |
| --- | --- |
| `ExtendedTime.ExtendedTime` | A time that can go past 24:00 (`'25:30:00'`, up to `'47:59:59'`) |
| `ExtendedTime.DurationLike` | The amount `add` takes (`{ hours?, minutes?, seconds?, milliseconds? }`) |
| `ExtendedTime.Fields` | The object `from` takes (`{ hour, minute?, second? }`) |
| `ExtendedTime.FromTimeOptions` | Options of `fromTime` (`dayStartHour`) |

#### `DateTime`

A wall-clock date-time without a time zone, as `'YYYY-MM-DDTHH:MM:SS'`. Conversions with instants take a `timeZone`.

| Function | Description |
| --- | --- |
| `add(dateTime, duration)` | Adds a duration to a date-time (negative numbers subtract; a fraction of a second in the result is dropped) |
| `compare(a, b)` | Compares two date-times |
| `from(value, options?)` | Validates a string or an object and makes a date-time |
| `fromDate(date, options?)` | Reads a `Date` (an instant) as the wall-clock date-time of a place |
| `fromUtcDate(date)` | Reads a `Date` as a UTC date-time |
| `getDayOfMonth(dateTime)` | The day of the month |
| `getHour(dateTime)` | The hour |
| `getMinute(dateTime)` | The minute |
| `getMinutesBetween(start, end)` | The difference in minutes (`end - start`) |
| `getMonth(dateTime)` | The month number |
| `getSecond(dateTime)` | The second |
| `getYear(dateTime)` | The year number |
| `isValid(value)` | Whether the value is a date-time in the stored form (`'YYYY-MM-DDTHH:MM:SS'`) that exists |
| `now(options?)` | The current date-time |
| `round(dateTime, options)` | Rounds to an increment of hours, minutes, or seconds (every 15 minutes, for example) |
| `toCalendarDate(dateTime, options?)` | The date of the date-time (`dayStartHour` moves the start of a day) |
| `toDate(dateTime, options?)` | A `Date` (an instant) for the wall-clock date-time of a place |
| `toTime(dateTime)` | The time part |
| `toUtcDate(dateTime)` | A `Date` for the date-time read as UTC |

| Type | Description |
| --- | --- |
| `DateTime.DateTime` | A wall-clock date-time (`'2026-12-03T20:30:00'`) |
| `DateTime.DurationLike` | The amount `add` takes (`{ years?, months?, weeks?, days?, hours?, minutes?, seconds?, milliseconds? }`) |
| `DateTime.Fields` | The object `from` takes (`{ year, month, day, hour?, minute?, second? }`) |
| `DateTime.FromOptions` | Options of `from` (`timeZone`, `offset`) |
| `DateTime.NowOptions` | Options of `now` (`timeZone`, `smallestUnit`) |

#### `Instant`

A point in time, as an ISO 8601 UTC string with milliseconds (`'YYYY-MM-DDTHH:MM:SS.sssZ'`).

| Function | Description |
| --- | --- |
| `add(instant, duration)` | Adds elapsed time (negative numbers subtract) |
| `compare(a, b)` | Compares two instants |
| `from(value, options?)` | Validates a value and makes an instant |
| `isValid(value)` | Whether the value is an instant in the stored form (`'YYYY-MM-DDTHH:MM:SS.sssZ'`) that exists |
| `now()` | The current instant |
| `toDate(instant)` | A `Date` |
| `toDateTime(instant, options?)` | The wall-clock date-time of a place (same as `DateTime.from(i, { timeZone })`) |
| `toEpochMilliseconds(instant)` | Milliseconds since the epoch (1970-01-01T00:00:00Z) |

| Type | Description |
| --- | --- |
| `Instant.Instant` | An instant (`'2026-12-03T11:30:00.000Z'`) |
| `Instant.DurationLike` | The amount `add` takes (`{ hours?, minutes?, seconds?, milliseconds? }`) |
| `Instant.Fields` | The object `from` takes (`{ epochMilliseconds }`, such as a Temporal `Instant`) |

### Repeating values

#### `Month`

A month without a year, as a number from 1 to 12 (January is 1).

| Function | Description |
| --- | --- |
| `add(month, duration)` | Adds months (negative numbers subtract) |
| `compare(a, b, options?)` | Compares two months, counting from the first month of the year (`startMonth`) |
| `from(value, options?)` | Validates a number or a string and makes a month |
| `fromDate(date)` | The local month of a `Date` |
| `fromUtcDate(date)` | The UTC month of a `Date` |
| `getFiscalMonth(month, options?)` | Which month of the fiscal year (same as `YearMonth.getFiscalMonth`) |
| `getMaxDayOfMonth(month)` | The largest number of days in the month (29 for February) |
| `getMonthsUntil(from, to)` | Months from one month to the next occurrence of another |
| `getQuarter(month, options?)` | Which quarter of the fiscal year (same as `YearMonth.getQuarter`) |
| `isValid(value)` | Whether the value is a month (an integer from 1 to 12) |
| `list(options?)` | The twelve months, in order from the first month of the year |
| `now(options?)` | The current month |
| `toYearMonth(month, year)` | The year-month in a given year (same as `Year.toYearMonth(year, month)`) |

| Type | Description |
| --- | --- |
| `Month.Month` | A month (a number from `1` to `12`) |
| `Month.DurationLike` | The amount `add` takes (`{ months }`) |

#### `DayOfWeek`

A day of the week, as an ISO 8601 number (Monday is 1, Sunday is 7). `from` also takes `0` for Sunday.

| Function | Description |
| --- | --- |
| `add(dayOfWeek, duration)` | Adds days to a day of the week (negative numbers subtract) |
| `compare(a, b, options?)` | Compares two days of the week, counting from the start of the week |
| `from(value, options?)` | Validates a number, a string, or an object and makes a day of the week |
| `fromDate(date)` | The local day of the week of a `Date` |
| `fromUtcDate(date)` | The UTC day of the week of a `Date` |
| `getDaysUntil(from, to)` | Days from one day of the week to the next occurrence of another |
| `isValid(value)` | Whether the value is a day of the week (an ISO 8601 integer from 1 to 7) |
| `isWeekend(dayOfWeek, options?)` | Whether the day of the week is a weekend day |
| `list(options?)` | The seven days of the week, in order from the start of the week |
| `now(options?)` | Today's day of the week |

| Type | Description |
| --- | --- |
| `DayOfWeek.DayOfWeek` | A day of the week (ISO 8601: `1` is Monday, `7` is Sunday) |
| `DayOfWeek.DurationLike` | The amount `add` takes (`{ days }`) |
| `DayOfWeek.Fields` | The object `from` takes (a date, `{ year, month, day }`, such as a Temporal `PlainDate`) |
| `DayOfWeek.IsWeekendOptions` | Options of `isWeekend` (`weekend`) |

#### `MonthDay`

A month and day without a year, as `'MM-DD'` (birthdays, anniversaries).

| Function | Description |
| --- | --- |
| `compare(a, b, options?)` | Compares two month-days, counting from the first month of the year |
| `from(value, options?)` | Validates a string or an object and makes a month-day |
| `fromCalendarDate(date)` | The month-day of a date (same as `CalendarDate.toMonthDay`) |
| `fromDate(date)` | The local month-day of a `Date` |
| `fromUtcDate(date)` | The UTC month-day of a `Date` |
| `getDayOfMonth(monthDay)` | The day of the month |
| `getMonth(monthDay)` | The month number |
| `isValid(value)` | Whether the value is a month-day in the stored form (`'MM-DD'`) that exists in some year |
| `now(options?)` | Today's month-day |
| `toCalendarDate(monthDay, year, options?)` | The date in a given year (same as `Year.toCalendarDate(year, monthDay)`) |

| Type | Description |
| --- | --- |
| `MonthDay.MonthDay` | A month-day (`'12-03'`) |
| `MonthDay.Fields` | The object `from` takes (`{ month, day }`, or a Temporal `PlainMonthDay`) |

### Durations and partial dates

#### `Duration`

A length of time, as an integer number of milliseconds. Days count as 24 hours. To add one to a time or a date-time, pass it as `Time.add(time, { milliseconds: duration })`.

| Function | Description |
| --- | --- |
| `between(start, end)` | The difference between two dates, times, date-times, or instants, in milliseconds (`end - start`) |
| `compare(a, b)` | Compares two durations |
| `from(value)` | Validates a number, a string, or an object and makes a duration (an integer of milliseconds); anything finer than a millisecond is dropped |
| `isValid(value)` | Whether the value is a duration (a safe integer; negative numbers allowed) |
| `round(duration, options)` | Rounds to a unit from years to milliseconds (work hours down to 15 minutes, or a race time to 1/100 second, for example). Rounds half up by default |
| `toIsoString(duration)` | An ISO 8601 duration string (`5400000` is `'PT1H30M'`, `9580` is `'PT9.58S'`) |
| `toParts(duration, options?)` | Splits into years, months, weeks, days, hours, minutes, seconds, and milliseconds (`largestUnit` sets the largest unit, hours by default; `smallestUnit` rounds to that unit) |

| Type | Description |
| --- | --- |
| `Duration.Duration` | A duration in milliseconds (an integer) |
| `Duration.Fields` | The object `from` takes (`{ weeks?, days?, hours?, minutes?, seconds?, milliseconds? }`, or a Temporal `Duration`) |
| `Duration.LargestUnit` | The largest unit of `toParts` (`'millisecond'`, `'second'`, `'minute'`, `'hour'`, `'day'`, `'week'`, `'month'`, `'year'`) |
| `Duration.MonthOverflow` | The unit that takes a remainder of 12 months (`'day'`, `'month'`, `'year'`) |
| `Duration.RoundOptions` | Options of `round` (the shared `RoundOptions` with `'millisecond'` and days to years added to `unit`, combined with `YearMonthOptions`; for days and larger, `increment` can only be `1`) |
| `Duration.SmallestUnit` | The smallest unit of `toParts` (the same as `LargestUnit`) |
| `Duration.ToPartsOptions` | Options of `toParts` (`largestUnit`, `smallestUnit`, `roundingMode`, and `YearMonthOptions`) |
| `Duration.YearMonthOptions` | How years and months are counted (`relativeTo`, `daysPerYear`, `daysPerMonth`, `monthOverflow`), shared by `toParts` and `round` |
| `Duration.Parts` | The result of `toParts` (without the units larger than `largestUnit`) |

##### Splitting into years and months

Pass `'year'` or `'month'` as `largestUnit` of `toParts` to split into years and months.

```ts
// A contract term: the start date is known, so split by the actual calendar
const start = CalendarDate.from('2024-10-15');
const contract = Duration.between(start, CalendarDate.from('2027-01-20'));
Duration.toParts(contract, { largestUnit: 'year', relativeTo: start }); // { years: 2, months: 3, days: 5, hours: 0, … }

// Years of experience: there is no start date, so estimate with 365-day years and 30-day months
const experience = Duration.from({ days: 400 });
Duration.toParts(experience, { largestUnit: 'year' }); // { years: 1, months: 1, days: 5, hours: 0, … }
```

`Duration.between` does not include the end date. For a contract that includes its last day, such as April 1, 2025 to March 31, 2026, measure up to the next day, April 1, to get exactly one year (`DateRange.getExclusiveEnd` returns that day).

`relativeTo` does not take a `Date` or an `Instant`, because their date depends on where you read them. Convert both the start and the end to date-times first, and then take the difference.

```ts
const createdAt = Instant.from('2026-01-15T17:00:00Z');
const closedAt = Instant.from('2026-04-15T16:00:00Z');
const from = Instant.toDateTime(createdAt, { timeZone: 'America/New_York' }); // for a Date, DateTime.fromDate(date, { timeZone })
const to = Instant.toDateTime(closedAt, { timeZone: 'America/New_York' });
Duration.toParts(Duration.between(from, to), { largestUnit: 'month', relativeTo: from }); // { months: 3, days: 0, hours: 0, … }
```

The difference between two `Instant`s is the time that actually passed. In this example, which crosses a daylight saving change, it is one hour shorter (2 months, 30 days, 23 hours).

| Option | Type | Description |
| --- | --- | --- |
| `relativeTo?` | `CalendarDate \| DateTime` | The start of the duration. When passed, the actual calendar is used and the three options below are ignored. It only decides how many days each month has, so just the date part of a date-time is used |
| `daysPerYear?` | `number` | Days in a year (1 or more; fractions allowed). `365` by default |
| `daysPerMonth?` | `number` | Days in a month (1 or more; fractions allowed). `30` by default |
| `monthOverflow?` | `MonthOverflow` | The unit that takes a remainder that reaches 12 months but not a full year. `'day'` by default |

Twelve 30-day months are 360 days, 5 days short of a 365-day year. Choose how 360 to 364 days are expressed:

| Setting | 90 days | 361 days | 365 days |
| --- | --- | --- | --- |
| None (`monthOverflow: 'day'`) | 3 months | 11 months 31 days | 1 year |
| `monthOverflow: 'month'` | 3 months | 12 months 1 day | 1 year |
| `monthOverflow: 'year'` (drops the remaining days) | 3 months | 1 year | 1 year |
| `daysPerMonth: 365 / 12` (12 equal months) | 2 months 29 days | 11 months 26 days | 1 year |

##### Rounding while splitting

By default, `toParts` returns every unit without rounding. Pass `smallestUnit` to round to that unit first; the smaller units become `0`. `roundingMode` sets how to round. The default is `'trunc'` (toward zero); pass `'halfExpand'` to round half up, or `'expand'` to round up any remainder (even one extra day counts as a month).

```ts
// 2 years, 11 months, 25 days as "3 years"
const joined = CalendarDate.from('2023-04-01');
const tenure = Duration.between(joined, CalendarDate.from('2026-03-26'));
Duration.toParts(tenure, { largestUnit: 'year', smallestUnit: 'month', relativeTo: joined }); // { years: 2, months: 11, days: 0, … }
Duration.toParts(tenure, { largestUnit: 'year', smallestUnit: 'month', roundingMode: 'halfExpand', relativeTo: joined }); // { years: 3, months: 0, days: 0, … }

// The same for hours, minutes, and seconds
Duration.toParts(5399999, { smallestUnit: 'minute' }); // { hours: 1, minutes: 29, seconds: 0, milliseconds: 0 }
```

To get the rounded length itself, or to round to an increment such as 15 minutes, use `Duration.round`.

Years and months round half up from the exact middle between two boundaries: day 15 of a 30-day month, day 16 of a 31-day month, and day 183 of a 365-day year. If your rule fixes the number of days, such as "15 days or more count as a month", split without rounding and check `days` yourself.

`smallestUnit` cannot be larger than `largestUnit`. It cannot be `'week'` when splitting into years and months either, because weeks are not used there (both throw a `RangeError`).

Without a start date, `Duration.round` counts in years and months, the same as `largestUnit: 'year'`. When you split its result with `toParts`, pass the same `relativeTo`, `monthOverflow`, and so on.

#### `PartialDate`

A date whose precision is not known, as `'YYYY'`, `'YYYY-MM'`, or `'YYYY-MM-DD'` (dates of historical events, a birth year only).

| Function | Description |
| --- | --- |
| `compare(a, b)` | Compares two partial dates in string order |
| `from(value, options?)` | Validates a number, a string, or an object and makes a partial date |
| `getDayOfMonth(partialDate)` | The day of the month (`undefined` if not known) |
| `getMonth(partialDate)` | The month number (`undefined` if not known) |
| `getPrecision(partialDate)` | The precision (`'year'`, `'month'`, or `'day'`) |
| `getRange(partialDate)` | The range of dates the value can mean (both ends included) |
| `getYear(partialDate)` | The year number |
| `isValid(value)` | Whether the value is `'YYYY'`, `'YYYY-MM'`, or `'YYYY-MM-DD'` and exists |

| Type | Description |
| --- | --- |
| `PartialDate.PartialDate` | A date of unknown precision (`'2026'`, `'2026-12'`, or `'2026-12-03'`) |
| `PartialDate.Fields` | The object `from` takes (`{ year, month?, day? }`) |

### Ranges

#### `DateRange`

A date range, as `{ start, end }` with both ends included. `null` makes an end open.

| Function | Description |
| --- | --- |
| `compare(a, b)` | Compares two ranges (by start, then by end) |
| `contains(range, value)` | Whether a date or date-time is in the range (both ends included) |
| `countDays(range)` | The number of days (both ends included; 12/1–12/7 is 7) |
| `equals(a, b)` | Whether two ranges are equal (ranges are objects, so `===` does not work) |
| `from(value, options?)` | Validates an object or an ISO 8601 interval string and makes a date range |
| `getExclusiveEnd(range)` | The day after the end (for comparisons that exclude the end) |
| `getIntersection(a, b)` | The overlapping part of two ranges |
| `isValid(value)` | Whether the value is `{ start, end }` with dates or `null`, and `start <= end` |
| `iterate(range)` | Yields the dates in the range, one day at a time (both ends included) |
| `overlaps(a, b)` | Whether two ranges share at least one day |
| `toDateTimeRange(range)` | Converts to a date-time range that excludes the end (the reverse of `DateTimeRange.toDateRange`) |
| `toIsoString(range)` | An ISO 8601 interval string (`'2026-12-01/2026-12-07'`) |
| `toYearMonthRange(range, options?)` | The months the range covers (`2026-04-15`–`2026-06-10` is `2026-04`–`2026-06`) |

| Type | Description |
| --- | --- |
| `DateRange.DateRange` | A date range (`{ start, end }`, both ends included; `null` for an open end) |
| `DateRange.Bounded` | A date range with both ends (what `Year.getRange` and others return) |
| `DateRange.Fields` | The object `from` takes |

#### `YearMonthRange`

A year-month range, as `{ start, end }` with both ends included. `null` makes an end open.

| Function | Description |
| --- | --- |
| `compare(a, b)` | Compares two ranges (by start, then by end) |
| `contains(range, value, options?)` | Whether a year-month, date, or date-time is in the range (both ends included) |
| `countMonths(range)` | The number of months (both ends included; 2026-04–2027-03 is 12) |
| `equals(a, b)` | Whether two ranges are equal (ranges are objects, so `===` does not work) |
| `from(value, options?)` | Validates an object or an ISO 8601 interval string and makes a year-month range |
| `getExclusiveEnd(range)` | The month after the end (for comparisons that exclude the end) |
| `getIntersection(a, b)` | The overlapping part of two ranges |
| `isValid(value)` | Whether the value is `{ start, end }` with year-months or `null`, and `start <= end` |
| `iterate(range)` | Yields the year-months in the range, one month at a time (both ends included) |
| `overlaps(a, b)` | Whether two ranges share at least one month |
| `toDateRange(range, options?)` | Converts to a date range (`closingDay` gives the billing periods) |
| `toIsoString(range)` | An ISO 8601 interval string (`'2026-04/2027-03'`) |

| Type | Description |
| --- | --- |
| `YearMonthRange.YearMonthRange` | A year-month range (`{ start, end }`, both ends included; `null` for an open end) |
| `YearMonthRange.Bounded` | A year-month range with both ends (what `FiscalYear.getYearMonthRange` and others return) |
| `YearMonthRange.Fields` | The object `from` takes |

#### `TimeRange`

A daily time range, as `{ start, end }` with the end excluded. An end at or before the start goes past midnight (`22:00`–`02:00`), and equal ends mean 24 hours. An open end means the start or the end of the day.

| Function | Description |
| --- | --- |
| `contains(range, value)` | Whether a time, or the time of a date-time, is in the range (the end is excluded) |
| `crossesMidnight(range)` | Whether the range goes past midnight |
| `equals(a, b)` | Whether two ranges have the same values |
| `from(value, options?)` | Validates an object and makes a time range |
| `getDuration(range)` | The length in milliseconds (22:00–02:00 is 4 hours, 14400000) |
| `isValid(value)` | Whether the value is `{ start, end }` with times or `null` |
| `iterate(range, step)` | Yields times at a fixed step (the end is excluded) |
| `overlaps(a, b)` | Whether two ranges overlap for some length of time (touching ends do not overlap) |
| `toDateTimeRange(range, date)` | The date-time range on a given day |
| `toExtended(range)` | The range in extended times, so that the end comes after the start (for display) |

| Type | Description |
| --- | --- |
| `TimeRange.TimeRange` | A daily time range (`{ start, end }`, the end excluded; an end at or before the start goes past midnight) |
| `TimeRange.Extended` | A time range in extended times (what `toExtended` returns) |
| `TimeRange.Fields` | The object `from` takes |
| `TimeRange.Step` | The step of `iterate` (`{ hours?, minutes?, seconds?, milliseconds? }`). To pass a `Duration`, use `milliseconds`; it must be a multiple of 1000 |

#### `DateTimeRange`

A date-time range, as `{ start, end }` with the end excluded. `null` makes an end open.

| Function | Description |
| --- | --- |
| `compare(a, b)` | Compares two ranges (by start, then by end) |
| `contains(range, dateTime)` | Whether a date-time is in the range (the end is excluded) |
| `equals(a, b)` | Whether two ranges are equal (ranges are objects, so `===` does not work) |
| `from(value, options?)` | Validates an object or an ISO 8601 interval string and makes a date-time range |
| `getDuration(range)` | The length in milliseconds |
| `getDurationInTimeRange(range, timeRange)` | The part of the range that falls in a daily time range, in milliseconds (night hours of a shift) |
| `getIntersection(a, b)` | The overlapping part of two ranges |
| `isValid(value)` | Whether the value is `{ start, end }` with date-times or `null`, and `start <= end` |
| `iterate(range, step)` | Yields date-times at a fixed step (the end is excluded) |
| `overlaps(a, b)` | Whether two ranges overlap (reservations, for example) |
| `splitByDate(range, options?)` | Splits the range by day (for daily totals) |
| `toDateRange(range)` | The dates the range covers (the reverse of `DateRange.toDateTimeRange`) |
| `toIsoString(range)` | An ISO 8601 interval string (`'2026-12-03T20:00:00/2026-12-04T06:00:00'`) |

| Type | Description |
| --- | --- |
| `DateTimeRange.DateTimeRange` | A date-time range (`{ start, end }`, the end excluded; `null` for an open end) |
| `DateTimeRange.Bounded` | A date-time range with both ends |
| `DateTimeRange.Fields` | The object `from` takes |
| `DateTimeRange.Step` | The step of `iterate` (`{ weeks?, days?, hours?, minutes?, seconds?, milliseconds? }`). To pass a `Duration`, use `milliseconds`; it must be a multiple of 1000 |
| `DateTimeRange.SplitByDateOptions` | Options of `splitByDate` (`dayStartHour`) |
| `DateTimeRange.DatePart` | An element of the result of `splitByDate` (`{ date, range }`) |

## Displaying values

This library does not format or parse display strings. Pass values to `Intl` (or another formatting library) where you show them.

Kinds that a `Date` can hold (dates, year-months, years, times, date-times, instants) go through `toDate`. Kinds that a `Date` cannot hold (fiscal years, quarters, week numbers, extended times, partial dates) are built from their parts.

```ts
const date = CalendarDate.from('2026-12-03');
const options = { month: 'long', day: 'numeric', weekday: 'short' } as const;
new Intl.DateTimeFormat('en-US', options).format(CalendarDate.toDate(date)); // 'Thu, December 3'
new Intl.DateTimeFormat('ja-JP', options).format(CalendarDate.toDate(date)); // '12月3日(木)'

const month = YearMonth.from('2026-12');
new Intl.DateTimeFormat('en-US', { year: 'numeric', month: 'long' }).format(YearMonth.toDate(month)); // 'December 2026'

// The Japanese era calendar
new Intl.DateTimeFormat('ja-JP-u-ca-japanese', { era: 'long', year: 'numeric', month: 'long', day: 'numeric' })
  .format(CalendarDate.toDate(date)); // '令和8年12月3日'

// "3 days ago", "yesterday"
const relative = new Intl.RelativeTimeFormat('en-US', { numeric: 'auto' });
relative.format(CalendarDate.getDaysBetween(date, CalendarDate.from('2026-11-30')), 'day'); // '3 days ago'

// Durations
new Intl.DurationFormat('en-US', { style: 'long' }).format(Duration.toParts(5400000)); // '1 hour, 30 minutes'
new Intl.DurationFormat('en-US', { style: 'digital' }).format(Duration.toParts(5400000)); // '1:30:00'
// Years and months only
const { years, months } = Duration.toParts(Duration.from({ days: 400 }), { largestUnit: 'year' });
new Intl.DurationFormat('en-US', { style: 'long' }).format({ years, months }); // '1 year, 1 month'
// Lengths over 24 hours are not carried into days
const total = Duration.from({ hours: 100, minutes: 5 });
new Intl.DurationFormat('en-US', { style: 'digital' }).format(Duration.toParts(total)); // '100:05:00' (hours, minutes, seconds)
new Intl.DurationFormat('en-US', { style: 'digital', secondsDisplay: 'auto' }).format(Duration.toParts(total)); // '100:05' (hours and minutes, when seconds are 0)
new Intl.DurationFormat('en-US', { style: 'long' }).format(Duration.toParts(total)); // '100 hours, 5 minutes'
Duration.toParts(total, { largestUnit: 'day' }); // { days: 4, hours: 4, minutes: 5, seconds: 0, milliseconds: 0 } (to split into days)
// Not carried into hours
const elapsed = Duration.toParts(Duration.from({ minutes: 125, seconds: 30 }), { largestUnit: 'minute' }); // { minutes: 125, seconds: 30, milliseconds: 0 }
new Intl.DurationFormat('en-US', { style: 'digital', hoursDisplay: 'auto' }).format(elapsed); // '125:30'
new Intl.DurationFormat('en-US', { style: 'long' }).format(elapsed); // '125 minutes, 30 seconds'
// Finer than a second
const record = Duration.toParts(Duration.from('PT9.58S'), { largestUnit: 'second' }); // { seconds: 9, milliseconds: 580 }
new Intl.DurationFormat('en-US', { style: 'digital', hoursDisplay: 'auto', fractionalDigits: 2 }).format(record); // '00:09.58'

// Kinds that Intl does not have
const quarter = FiscalQuarter.from('2026-Q3');
`FY${FiscalQuarter.getFiscalYear(quarter)} Q${FiscalQuarter.getQuarter(quarter)}`; // 'FY2026 Q3'
const shift = TimeRange.toExtended(TimeRange.from({ start: '18:00', end: '02:00' }));
`${shift.start.slice(0, 5)}–${shift.end.slice(0, 5)}`; // '18:00–26:00'
```

A name of a day of the week or a month needs a date on that day; `Week.toCalendarDate` gives one:

```ts
const thursday = Week.toCalendarDate(Week.from('2026-W01'), DayOfWeek.from(4));
new Intl.DateTimeFormat('en-US', { weekday: 'long' }).format(CalendarDate.toDate(thursday)); // 'Thursday'
```

Notes on `Intl`:

- Format the `Date` from `toDate`, not a Temporal object. Temporal's `PlainYearMonth` throws `RangeError: Mismatched calendars` with locales whose default calendar is not ISO, and Temporal's `PlainDate` can give a different result from a `Date`
- `formatRange` of a time range that crosses midnight shows both dates. To show `18:00–26:00`, build the string from `TimeRange.toExtended` as above

## Using with `@fringeworks/list-query`

Values are strings and numbers, so they work with `createFilter` and `createSort` as they are.

```ts
import { createFilter, createSort } from '@fringeworks/list-query';

const range = DateRange.from('2026-12-01/2026-12-07');

// A date column: both ends included
items.filter(createFilter({ date: { between: [range.start, range.end] } }));

// A date-time column: exclude the day after the end
items.filter(
  createFilter({
    createdAt: { '>=': range.start, '<': DateRange.getExclusiveEnd(range) },
  }),
);

// An open range, or any other condition, as a function
const fromDecember5 = DateRange.from('2026-12-05/..');
items.filter(createFilter({ date: (value) => DateRange.contains(fromDecember5, value) }));

// Sorting needs no comparison function
items.sort(createSort([{ key: 'date', direction: 'desc' }]));
```

Writing `{ createdAt: { '<=': range.end } }` for a date-time column leaves out most of December 7: `'2026-12-07T10:00:00' <= '2026-12-07'` is `false`, because a string that starts with the other string is the greater one. The same happens in SQL (`created_at <= '2026-12-07'` compares with midnight) and with `Date`. Use the exclusive end, as above.

## Pitfalls this library takes care of

| Pitfall | What to do |
| --- | --- |
| The months of `Date` start at 0, so `date.getMonth()` is off by one | Use `Month.fromDate(date)`. `Month.from(0)` throws, so January passed as `0` is caught |
| `new Date('2026-12-03')` is read as UTC, and `toISOString().slice(0, 10)` gives the UTC date | Keep dates as `CalendarDate` strings. Use `CalendarDate.fromDate(date)` for the local date of a `Date` |
| A `Date` in JSON becomes a UTC string and turns into another day on the receiving side | Send `CalendarDate` or `DateTime` strings. They have no time zone to shift |
| Adding a month to January 31 | `CalendarDate.add` moves to the last day of the month (`'2026-02-28'`). A closing day of `31` means the last day in shorter months |
| Whether a range includes its end | Date and year-month ranges include both ends. For queries that exclude the end, use `getExclusiveEnd`. Date-time and time ranges exclude the end |
| Comparing date-times with dates (`'2026-12-31T10:00' <= '2026-12-31'` is `false`) | Take the date first with `DateTime.toCalendarDate`, or compare with the exclusive end |
| Times that cross midnight (`22:00`–`02:00`) and times past 24:00 (`25:00`) | `TimeRange` handles ranges across midnight, and `ExtendedTime` holds `'25:00:00'` |
| A business day that starts at 5 a.m., not at midnight | Pass `dayStartHour: 5` to `now`, `from`, `DateTime.toCalendarDate`, and `DateTimeRange.splitByDate` |
| Ages of people born on February 29 | `CalendarDate.getYearsBetween` counts full years; February 28 counts as the birthday in common years. `getNextMonthDay` takes `leapDay` |
| Fiscal years that do not start in January | `FiscalYear` and `FiscalQuarter` take `startMonth` and `naming` |
| Daylight saving time | `DateTime` is a wall-clock value, so adding a day is always the same time of day. `DateTime.toDate` moves a time that does not exist forward (2:30 becomes 3:30) |

## Moving from date-fns and `Date`

Convert a `Date` to a value as soon as you receive it, calculate with values, and convert back with `toDate` only where another library needs a `Date`. Calculating while keeping a `Date` is what date-fns is for; this library does not repeat it.

| date-fns | This library |
| --- | --- |
| `parseISO('2026-12-03')` | `CalendarDate.from('2026-12-03')` (`DateTime.from` for date-times) |
| `isValid(date)` | `CalendarDate.isValid(value)` |
| `format(date, ...)` | `Intl.DateTimeFormat` with `CalendarDate.toDate(date)` (see [Displaying values](#displaying-values)) |
| `startOfDay(date)` | `CalendarDate.fromDate(date)` (the date itself) |
| `addDays(date, 1)`, `subDays(date, 1)` | `CalendarDate.add(date, { days: 1 })`, `CalendarDate.add(date, { days: -1 })` |
| `addWeeks`, `addMonths`, `addYears` | `CalendarDate.add(date, { weeks })`, `{ months }`, `{ years }` |
| `addHours`, `addMinutes` | `DateTime.add(dateTime, { hours })`, `{ minutes }` |
| `differenceInCalendarDays(b, a)` | `CalendarDate.getDaysBetween(a, b)` |
| `differenceInCalendarMonths(b, a)` | `YearMonth.getMonthsBetween(CalendarDate.toYearMonth(a), CalendarDate.toYearMonth(b))` |
| `differenceInYears(b, a)` | `CalendarDate.getYearsBetween(a, b)` |
| `differenceInMinutes(b, a)` | `DateTime.getMinutesBetween(a, b)` |
| `differenceInCalendarISOWeeks(b, a)` | `Week.getWeeksBetween(CalendarDate.toWeek(a), CalendarDate.toWeek(b))` |
| `isSameDay(a, b)` | `CalendarDate.fromDate(a) === CalendarDate.fromDate(b)` |
| `isSameMonth(a, b)` | `CalendarDate.toYearMonth(a) === CalendarDate.toYearMonth(b)` |
| `isBefore(a, b)`, `compareAsc` | `a < b`, `CalendarDate.compare` |
| `startOfMonth(date)`, `endOfMonth(date)` | `CalendarDate.getStartOfMonth(date)`, `YearMonth.getRange(CalendarDate.toYearMonth(date)).end` |
| `startOfWeek(date, { weekStartsOn: 1 })` | `CalendarDate.getStartOfWeek(date, { weekStartsOn: 1 })` |
| `getDay(date)` | `CalendarDate.getDayOfWeek(date)` (Sunday is `7`) |
| `getISOWeek(date)` | `Week.getWeek(CalendarDate.toWeek(date))` |
| `getQuarter(date)` | `YearMonth.getQuarter(CalendarDate.toYearMonth(date), { startMonth: 1 })` (calendar quarters; the default is a fiscal year starting in April) |
| `getDaysInMonth(date)` | `YearMonth.getDaysInMonth(CalendarDate.toYearMonth(date))` |
| `isLeapYear(date)` | `Year.isLeapYear(CalendarDate.getYear(date))` |
| `isWeekend(date)` | `DayOfWeek.isWeekend(CalendarDate.getDayOfWeek(date))` |
| `nextMonday(date)` | `CalendarDate.getNextDayOfWeek(date, DayOfWeek.from(1))` |
| `eachDayOfInterval({ start, end })` | `DateRange.iterate(range)` |
| `eachMonthOfInterval({ start, end })` | `YearMonthRange.iterate(range)` |
| `isWithinInterval(date, interval)` | `DateRange.contains(range, date)` |
| `areIntervalsOverlapping(a, b)` | `DateRange.overlaps(a, b)`, `DateTimeRange.overlaps(a, b)` |
| `getOverlappingDaysInIntervals(a, b)` | `DateRange.countDays(DateRange.getIntersection(a, b))` (check for `undefined` first) |
| `roundToNearestMinutes(date, { nearestTo: 15 })` | `DateTime.round(dateTime, { unit: 'minute', increment: 15 })` |
| `intervalToDuration`, `formatDuration` | `Duration.between`, `Duration.toParts`, and `Intl.DurationFormat` |
| `formatDistance`, `formatRelative` | `CalendarDate.getDaysBetween` and `Intl.RelativeTimeFormat` |

## License

MIT
