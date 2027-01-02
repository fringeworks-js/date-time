# @fringeworks/date-time

`@fringeworks/date-time` is a library some will find handy, for handling dates, times, months, fiscal years, and similar values as strings and numbers, without time zone shifts.

**[日本語のREADMEはこちら](./README.ja.md)**

> **Note**: While the version is 0.x, minor releases (such as 0.3 → 0.4) may include breaking API changes.

## Features

- **Values are just strings and numbers**: a date is `'2026-12-03'` and a year is `2026`. Compare, sort, and save them as JSON as they are
- **Dates never shift with the time zone**: a date has no time zone, so it never turns into the previous day on another machine
- **Functions grouped by type**: `CalendarDate.add`, `YearMonth.getRange`, and so on, so your editor's completion shows what each type can do
- **Values that business apps need**: fiscal years and quarters, closing days, ISO weeks, times past 24:00, and time slots that cross midnight
- **Mixed-up types are caught at compile time**: values stored as strings, such as dates and months, have distinct types
- **No dependencies**: uses only the ECMAScript standard and `Intl`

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

## Choosing a type

Each type name links to its API section.

| Use | Type | Example |
| --- | --- | --- |
| **Dates and months** | | |
| A date without a time, such as a due date or a birthday | [`CalendarDate`](#calendardate) | `'2026-12-03'` |
| A billing month or a monthly total (closing days supported) | [`YearMonth`](#yearmonth) | `'2026-12'` |
| A year | [`Year`](#year) | `2026` |
| A weekly total (ISO weeks, starting on Monday) | [`Week`](#week) | `'2026-W49'` |
| **Fiscal years and quarters** | | |
| A fiscal year (starting in April, for example) | [`FiscalYear`](#fiscalyear) | `2026` |
| A quarter of a specific fiscal year | [`FiscalQuarter`](#fiscalquarter) | `'2026-Q3'` |
| A quarter number | [`Quarter`](#quarter) | `3` |
| **Times and date-times** | | |
| A time without a date, such as an opening time | [`Time`](#time) | `'20:30:00'` |
| A time past 24:00, such as the end of a night shift | [`ExtendedTime`](#extendedtime) | `'25:30:00'` |
| A date and time set by the local clock, such as a meeting or a booking | [`DateTime`](#datetime) | `'2026-12-03T20:30:00'` |
| A timestamp, such as a creation time or a log entry | [`Instant`](#instant) | `'2026-12-03T11:30:00.000Z'` |
| **Repeating values** | | |
| A month without a year, as in "every December" | [`Month`](#month) | `12` |
| A day of the week, such as a regular closing day | [`DayOfWeek`](#dayofweek) | `4` (Thursday) |
| A month and day that comes every year, such as an anniversary | [`MonthDay`](#monthday) | `'12-03'` |
| **Durations and partial dates** | | |
| A length of time, such as hours worked | [`Duration`](#duration) | `5400000` (milliseconds) |
| A date known only to the year or month | [`PartialDate`](#partialdate) | `'2026'`, `'2026-12'` |
| **Ranges** | | |
| A range of dates, such as a booking or validity period | [`DateRange`](#daterange) | `{ start, end }` |
| A range of months, as in "April to the next March" | [`YearMonthRange`](#yearmonthrange) | `{ start, end }` |
| A time slot that repeats every day, such as opening hours | [`TimeRange`](#timerange) | `{ start, end }` |
| A range of date-times, such as a rental period | [`DateTimeRange`](#datetimerange) | `{ start, end }` |

Some types are easy to confuse. Choose between them as follows.

| Types | How to choose |
| --- | --- |
| `DateTime` and `Instant` | `DateTime` for events and bookings, `Instant` for records of what has happened |
| `CalendarDate` and `DateTime` | `CalendarDate` if you don't need a time. A `DateTime` at midnight can shift to another date when converted to a `Date` |
| `CalendarDate` and `MonthDay` | `CalendarDate` for a date of birth, `MonthDay` for the birthday that comes every year |
| `Time` and `ExtendedTime` | `ExtendedTime` to treat 2:00 the next day as `'26:00:00'` of the day before |
| `FiscalQuarter` and `Quarter` | `FiscalQuarter` for "Q3 of fiscal 2026", `Quarter` for "Q3 of every year" |

Types stored as numbers, such as `Year` and `FiscalYear`, do not cause a compile error when mixed up.

Each type is exported under the same name as the namespace that holds its functions. You can also import one on its own, as in `@fringeworks/date-time/CalendarDate`.

```ts
import { CalendarDate } from '@fringeworks/date-time';

const due: CalendarDate = CalendarDate.from('2026-12-03');
```

## Validating external values

Validate values from API responses or input fields with `from` (throws a `RangeError` if invalid) or `isValid` before using them.

```ts
CalendarDate.from('2026-12-03'); // '2026-12-03'
CalendarDate.from('2026/12/03'); // RangeError

if (CalendarDate.isValid(input)) {
  // input is a CalendarDate
}
```

To convert a string with `Z` or an offset to a date or a date-time, specify a `timeZone`.

```ts
CalendarDate.from('2026-12-03T16:00:00Z', { timeZone: 'Asia/Tokyo' }); // '2026-12-04'
```

## Ranges

Whether a range includes its end depends on the type.

| Type | End | Option to change it |
| --- | --- | --- |
| `DateRange`, `YearMonthRange` | Included | `excludeEnd` of `from` |
| `TimeRange`, `DateTimeRange` | Excluded | `includeEnd` of `contains` and `iterate` |

Set `start` or `end` to `null` for a range without a start or an end (in a `TimeRange`, 0:00 or 24:00). Ranges are objects, so compare them with `equals`.

## Common options

| Option | Description |
| --- | --- |
| `timeZone` | An IANA time zone name. Defaults to the time zone of the environment |
| `dayStartHour` | The hour at which the date changes (0–23). With `5`, 2:30 a.m. belongs to the previous day |
| `closingDay` | The closing day (1–31 or `'last'`). With `20`, December runs from November 21 to December 20 |
| `startMonth` | The month a fiscal year starts in. Defaults to `4` |
| `naming` | Whether a fiscal year is named by its starting year (default) or ending year |
| `weekStartsOn` | The first day of the week. Defaults to Sunday |

## Passing values to other libraries

This library does not format values. For a library that takes a `Date`, convert with `toDate`. Convert a `Date` you receive with `fromDate`. For UTC, use `toUtcDate` and `fromUtcDate`.

```ts
CalendarDate.toDate(CalendarDate.from('2026-12-03')); // a Date at local midnight on December 3
CalendarDate.fromDate(new Date()); // today's local date
Duration.toParts(5400000); // { hours: 1, minutes: 30, seconds: 0, milliseconds: 0 }
```

For values a `Date` cannot hold, such as fiscal years and quarters, get the year or number with functions such as `FiscalQuarter.getFiscalYear` and pass those.

## Notes

- **Comparing a date-time with a date**: `'2026-12-07T10:00:00' <= '2026-12-07'` is `false`. To filter date-times by a range of dates, check that they are before the next day, which `DateRange.getExclusiveEnd` returns
- **Month ends**: one month after January 31 is February 28 (29 in a leap year)
- **Day-of-week numbers**: Sunday is `7`, unlike `getDay` of `Date`
- **Daylight saving time**: `DateTime` ignores it and counts a day as 24 hours. Use `Instant` for the time that actually passed
- **Fractions of a second**: `Time` and `DateTime` go down to seconds and drop anything smaller
- **Ages of people born on February 29**: `CalendarDate.getYearsBetween` adds a year on February 28 in non-leap years

## API

For details of arguments, options, and types, see the JSDoc shown in your editor.

### Dates and months

#### `CalendarDate`

A date without a time or a time zone, as `'YYYY-MM-DD'`.

| Function | Description |
| --- | --- |
| `add(date, duration)` | Adds years, months, weeks, and days to a date (negative numbers subtract) |
| `compare(a, b)` | Compares two dates |
| `from(value, options?)` | Validates a string or object and converts it to a date |
| `fromDate(date)` | Returns the date of a `Date` in local time |
| `fromUtcDate(date)` | Returns the date of a `Date` in UTC |
| `getDayOfMonth(date)` | Returns the day of the month of a date |
| `getDayOfWeek(date)` | Returns the day of the week of a date |
| `getDaysBetween(start, end)` | Returns the number of days between two dates (`end - start`) |
| `getMonth(date)` | Returns the month of a date |
| `getNextDayOfWeek(date, dayOfWeek, options?)` | Returns the next date on a day of the week (such as "next Monday") |
| `getNextMonthDay(date, monthDay, options?)` | Returns the next date on a month-day (such as "next birthday") |
| `getPreviousDayOfWeek(date, dayOfWeek, options?)` | Returns the previous date on a day of the week (such as "last Monday") |
| `getPreviousMonthDay(date, monthDay, options?)` | Returns the previous date on a month-day (such as "last birthday") |
| `getStartOfMonth(date)` | Returns the first day of the month a date belongs to |
| `getStartOfWeek(date, options?)` | Returns the first day of the week a date belongs to |
| `getYear(date)` | Returns the year of a date |
| `getYearsBetween(start, end)` | Returns the number of full years between two dates (such as an age) |
| `isValid(value)` | Checks whether a value is an existing date in the `'YYYY-MM-DD'` format |
| `iterate(start, end)` | Iterates over the dates between two dates, one day at a time (both ends included) |
| `now(options?)` | Returns today's date |
| `toDate(date)` | Converts a date to a local `Date` at midnight |
| `toDateTime(date, time)` | Combines a date with a time into a date-time (same as `Time.toDateTime(time, date)`) |
| `toMonthDay(date)` | Returns the month-day of a date (same as `MonthDay.fromCalendarDate`) |
| `toUtcDate(date)` | Converts a date to a UTC `Date` at midnight |
| `toWeek(date)` | Returns the ISO week a date belongs to (`'2026-W49'`) |
| `toYearMonth(date, options?)` | Returns the month a date belongs to |

#### `YearMonth`

A month of a year, as `'YYYY-MM'`. Options take a `closingDay` for billing periods.

| Function | Description |
| --- | --- |
| `add(yearMonth, duration)` | Adds years and months to a year-month (negative numbers subtract) |
| `compare(a, b)` | Compares two year-months |
| `contains(yearMonth, value, options?)` | Checks whether a date, date-time, or year-month is in the month |
| `from(value, options?)` | Validates a string or object and converts it to a year-month |
| `fromCalendarDate(date, options?)` | Returns the month a date belongs to |
| `fromDate(date)` | Returns the year-month of a `Date` in local time |
| `fromUtcDate(date)` | Returns the year-month of a `Date` in UTC |
| `getDaysInMonth(yearMonth)` | Returns the number of days in a year-month |
| `getFiscalMonth(yearMonth, options?)` | Returns the position of a year-month in its fiscal year |
| `getFiscalYear(yearMonth, options?)` | Returns the fiscal year of a year-month |
| `getMonth(yearMonth)` | Returns the month number of a year-month |
| `getMonthsBetween(start, end)` | Returns the number of months between two year-months (`end - start`) |
| `getQuarter(yearMonth, options?)` | Returns the fiscal quarter of a year-month |
| `getRange(yearMonth, options?)` | Returns the date range of a year-month (both ends included) |
| `getWeeks(yearMonth, options?)` | Returns the weeks of a monthly calendar |
| `getYear(yearMonth)` | Returns the year of a year-month |
| `isValid(value)` | Checks whether a value is a valid year-month in the `'YYYY-MM'` format |
| `iterate(start, end)` | Iterates over the year-months between two year-months, one month at a time (both ends included) |
| `now(options?)` | Returns the current month |
| `toCalendarDate(yearMonth, day)` | Converts a year-month to a date by specifying a day |
| `toDate(yearMonth)` | Converts a year-month to a local `Date` at midnight on the 1st |
| `toFiscalQuarter(yearMonth, options?)` | Returns the quarter a year-month belongs to (`'2026-Q1'`) |
| `toUtcDate(yearMonth)` | Converts a year-month to a UTC `Date` at midnight on the 1st |

#### `Year`

A year, as a number from 1 to 9999.

| Function | Description |
| --- | --- |
| `add(year, duration)` | Adds years to a year (negative numbers subtract) |
| `compare(a, b)` | Compares two years |
| `contains(year, value)` | Checks whether a date, date-time, or year-month is in the year |
| `from(value, options?)` | Validates a number or string and converts it to a year |
| `fromDate(date)` | Returns the year of a `Date` in local time |
| `fromUtcDate(date)` | Returns the year of a `Date` in UTC |
| `getDaysInYear(year)` | Returns the number of days in a year |
| `getRange(year)` | Returns the date range of a year (January 1 to December 31, both ends included) |
| `isLeapYear(year)` | Checks whether a year is a leap year (divisible by 4 but not by 100, or divisible by 400) |
| `isValid(value)` | Checks whether a value is a year (an integer from 1 to 9999) |
| `now(options?)` | Returns the current year |
| `toCalendarDate(year, monthDay, options?)` | Converts a year to a date by specifying a month-day (same as `MonthDay.toCalendarDate(monthDay, year)`) |
| `toDate(year)` | Converts a year to a local `Date` at midnight on January 1 |
| `toUtcDate(year)` | Converts a year to a UTC `Date` at midnight on January 1 |
| `toYearMonth(year, month)` | Converts a year to a year-month by specifying a month |

#### `Week`

An ISO 8601 week (Monday to Sunday), as `'YYYY-Www'`.

| Function | Description |
| --- | --- |
| `add(week, duration)` | Adds weeks to a week (negative numbers subtract) |
| `compare(a, b)` | Compares two weeks |
| `contains(week, value)` | Checks whether a date or date-time is in the week |
| `from(value, options?)` | Validates a string or object and converts it to a week |
| `fromCalendarDate(date)` | Returns the week a date belongs to |
| `fromDate(date)` | Returns the week of a `Date` in local time |
| `fromUtcDate(date)` | Returns the week of a `Date` in UTC |
| `getRange(week)` | Returns the date range of a week (Monday to Sunday, both ends included) |
| `getWeek(week)` | Returns the week number of a week |
| `getWeeksBetween(start, end)` | Returns the number of weeks between two weeks (`end - start`) |
| `getWeeksInYear(weekYear)` | Returns the number of ISO weeks in a week-numbering year |
| `getWeekYear(week)` | Returns the week-numbering year of a week |
| `isValid(value)` | Checks whether a value is a week in the `'YYYY-Www'` format that exists in that year |
| `iterate(start, end)` | Iterates over the weeks between two weeks, one week at a time (both ends included) |
| `now(options?)` | Returns the current ISO week |
| `toCalendarDate(week, dayOfWeek)` | Converts a week to a date by specifying a day of the week |
| `toDate(week)` | Converts a week to a local `Date` at midnight on Monday |
| `toUtcDate(week)` | Converts a week to a UTC `Date` at midnight on Monday |

### Fiscal years and quarters

#### `FiscalYear`

A fiscal year, as a number. It starts in April by default; change this with `startMonth` and `naming`.

| Function | Description |
| --- | --- |
| `add(fiscalYear, duration)` | Adds years to a fiscal year (negative numbers subtract) |
| `compare(a, b)` | Compares two fiscal years |
| `contains(fiscalYear, value, options?)` | Checks whether a date, date-time, or year-month is in the fiscal year |
| `from(value, options?)` | Validates a number or string and converts it to a fiscal year |
| `fromDate(date, options?)` | Returns the fiscal year of a `Date` in local time |
| `fromUtcDate(date, options?)` | Returns the fiscal year of a `Date` in UTC |
| `getRange(fiscalYear, options?)` | Returns the date range of a fiscal year (both ends included) |
| `getYearMonthRange(fiscalYear, options?)` | Returns the year-month range of a fiscal year (both ends included) |
| `isValid(value)` | Checks whether a value is a fiscal year (an integer from 1 to 9999) |
| `now(options?)` | Returns the current fiscal year |
| `toFiscalQuarter(fiscalYear, quarter)` | Creates a quarter from a fiscal year and a quarter number (`'2026-Q1'`) |
| `toYearMonth(fiscalYear, fiscalMonth, options?)` | Converts a fiscal year to a year-month by specifying the position of the month (month 1 of fiscal year 2026 with an April start is `2026-04`) |

#### `FiscalQuarter`

A quarter of a fiscal year, as `'YYYY-Qn'`. The year part is the fiscal year, so by default `'2026-Q1'` is April to June 2026.

| Function | Description |
| --- | --- |
| `add(fiscalQuarter, duration)` | Adds years and quarters to a quarter (negative numbers subtract) |
| `compare(a, b)` | Compares two quarters |
| `contains(fiscalQuarter, value, options?)` | Checks whether a date, date-time, or year-month is in the quarter |
| `from(value, options?)` | Validates a string or object and converts it to a quarter |
| `fromDate(date, options?)` | Returns the quarter of a `Date` in local time |
| `fromUtcDate(date, options?)` | Returns the quarter of a `Date` in UTC |
| `fromYearMonth(yearMonth, options?)` | Returns the quarter a year-month belongs to |
| `getFiscalYear(fiscalQuarter)` | Returns the fiscal year of a quarter |
| `getQuarter(fiscalQuarter)` | Returns the number of a quarter |
| `getQuartersBetween(start, end)` | Returns the number of quarters between two quarters (`end - start`) |
| `getRange(fiscalQuarter, options?)` | Returns the date range of a quarter (both ends included) |
| `getYearMonthRange(fiscalQuarter, options?)` | Returns the year-month range of a quarter (both ends included) |
| `isValid(value)` | Checks whether a value is a quarter in the `'YYYY-Qn'` format |
| `iterate(start, end)` | Iterates over the quarters between two quarters, one at a time (both ends included) |
| `now(options?)` | Returns the current quarter |

#### `Quarter`

A quarter number, from 1 to 4.

| Function | Description |
| --- | --- |
| `getMonths(quarter, options?)` | Returns the months in a quarter |
| `isValid(value)` | Checks whether a value is a quarter number (an integer from 1 to 4) |

### Times and date-times

#### `Time`

A time of day, as `'HH:mm:ss'` (to the second).

| Function | Description |
| --- | --- |
| `add(time, duration)` | Adds hours, minutes, seconds, and milliseconds to a time (negative numbers subtract) |
| `compare(a, b)` | Compares two times |
| `from(value, options?)` | Validates a string or object and converts it to a time |
| `fromDate(date)` | Returns the time of a `Date` in local time |
| `fromUtcDate(date)` | Returns the time of a `Date` in UTC |
| `getHour(time)` | Returns the hour of a time |
| `getMinute(time)` | Returns the minute of a time |
| `getMinutesBetween(start, end)` | Returns the difference between two times in minutes (`end - start`) |
| `getSecond(time)` | Returns the second of a time |
| `isValid(value)` | Checks whether a value is a time from 00:00:00 to 23:59:59 in the `'HH:mm:ss'` format |
| `now(options?)` | Returns the current time |
| `round(time, options)` | Rounds a time to a unit of hours, minutes, or seconds (such as 15-minute booking slots or the `step` of an input) |
| `toDate(time, date?)` | Converts a time to a local `Date` |
| `toDateTime(time, date)` | Combines a time with a date into a date-time (same as `CalendarDate.toDateTime(date, time)`) |
| `toUtcDate(time, date?)` | Converts a time to a UTC `Date` |

#### `ExtendedTime`

A time past 24:00, such as `'25:30:00'` for 1:30 the next morning (up to `'47:59:59'`).

| Function | Description |
| --- | --- |
| `add(extendedTime, duration)` | Adds hours, minutes, seconds, and milliseconds to an extended time (negative numbers subtract) |
| `compare(a, b)` | Compares two extended times |
| `from(value)` | Validates a string or object and converts it to an extended time |
| `fromDateTime(dateTime, date)` | Converts a date-time to a time counted from midnight of a base date |
| `fromTime(time, options?)` | Converts a time to an extended time (adds 24 hours if it is before the hour at which the day changes) |
| `getDayOffset(extendedTime)` | Returns the number of days after the base date (1 for `'25:30:00'`, 0 for `'23:00:00'`) |
| `getHour(extendedTime)` | Returns the hour of an extended time |
| `getMinute(extendedTime)` | Returns the minute of an extended time |
| `getSecond(extendedTime)` | Returns the second of an extended time |
| `isValid(value)` | Checks whether a value is a time from 00:00:00 to 47:59:59 in the `'HH:mm:ss'` format |
| `toDateTime(extendedTime, date)` | Combines an extended time with a base date into a date-time |
| `toTime(extendedTime)` | Returns the time wrapped around at 24 hours (`'01:30:00'` for `'25:30:00'`) |

#### `DateTime`

A date-time without a time zone, as `'YYYY-MM-DDTHH:mm:ss'`.

| Function | Description |
| --- | --- |
| `add(dateTime, duration)` | Adds years, months, weeks, days, hours, minutes, seconds, and milliseconds to a date-time (negative numbers subtract) |
| `compare(a, b)` | Compares two date-times |
| `from(value, options?)` | Validates a string or object and converts it to a date-time |
| `fromDate(date, options?)` | Converts a `Date` to the date-time in a time zone |
| `fromUtcDate(date)` | Converts a `Date` to the date-time in UTC |
| `getDayOfMonth(dateTime)` | Returns the day of the month of a date-time |
| `getHour(dateTime)` | Returns the hour of a date-time |
| `getMinute(dateTime)` | Returns the minute of a date-time |
| `getMinutesBetween(start, end)` | Returns the difference between two date-times in minutes (`end - start`) |
| `getMonth(dateTime)` | Returns the month of a date-time |
| `getSecond(dateTime)` | Returns the second of a date-time |
| `getYear(dateTime)` | Returns the year of a date-time |
| `isValid(value)` | Checks whether a value is an existing date-time in the `'YYYY-MM-DDTHH:mm:ss'` format |
| `now(options?)` | Returns the current date-time |
| `round(dateTime, options)` | Rounds a date-time to a unit of hours, minutes, or seconds (such as every 15 minutes) |
| `toCalendarDate(dateTime, options?)` | Returns the date a date-time belongs to |
| `toDate(dateTime, options?)` | Converts a date-time in a time zone to a `Date` |
| `toTime(dateTime)` | Returns the time of a date-time |
| `toUtcDate(dateTime)` | Converts a date-time in UTC to a `Date` |

#### `Instant`

A timestamp, as a UTC string with milliseconds (`'YYYY-MM-DDTHH:mm:ss.sssZ'`).

| Function | Description |
| --- | --- |
| `add(instant, duration)` | Adds elapsed time to a timestamp (negative numbers subtract) |
| `compare(a, b)` | Compares two timestamps |
| `from(value, options?)` | Validates a value and converts it to a timestamp |
| `isValid(value)` | Checks whether a value is an existing timestamp in the `'YYYY-MM-DDTHH:mm:ss.sssZ'` format |
| `now()` | Returns the current timestamp |
| `toDate(instant)` | Converts a timestamp to a `Date` |
| `toDateTime(instant, options?)` | Converts a timestamp to the date-time in a time zone (same as `DateTime.from(i, { timeZone })`) |
| `toEpochMilliseconds(instant)` | Converts a timestamp to milliseconds since the epoch (1970-01-01T00:00:00Z) |

### Repeating values

#### `Month`

A month without a year, as a number from 1 to 12.

| Function | Description |
| --- | --- |
| `add(month, duration)` | Adds months to a month (negative numbers subtract) |
| `compare(a, b, options?)` | Compares two months, counting from the first month of the year |
| `from(value, options?)` | Validates a number or string and converts it to a month |
| `fromDate(date)` | Returns the month of a `Date` in local time |
| `fromUtcDate(date)` | Returns the month of a `Date` in UTC |
| `getFiscalMonth(month, options?)` | Returns the position of a month in the fiscal year (same as `YearMonth.getFiscalMonth`) |
| `getMaxDayOfMonth(month)` | Returns the largest number of days a month can have (29 for February) |
| `getMonthsUntil(from, to)` | Returns the number of months from one month to the next occurrence of another |
| `getQuarter(month, options?)` | Returns the fiscal quarter of a month (same as `YearMonth.getQuarter`) |
| `isValid(value)` | Checks whether a value is a month (an integer from 1 to 12) |
| `list(options?)` | Returns the 12 months, in order from the first month of the year |
| `now(options?)` | Returns the number of the current month |
| `toYearMonth(month, year)` | Converts a month to a year-month by specifying a year (same as `Year.toYearMonth(year, month)`) |

#### `DayOfWeek`

A day of the week, as a number from 1 (Monday) to 7 (Sunday).

| Function | Description |
| --- | --- |
| `add(dayOfWeek, duration)` | Adds days to a day of the week (negative numbers subtract) |
| `compare(a, b, options?)` | Compares two days of the week, counting from the first day of the week |
| `from(value, options?)` | Validates a number, string, or object and converts it to a day of the week |
| `fromDate(date)` | Returns the day of the week of a `Date` in local time |
| `fromUtcDate(date)` | Returns the day of the week of a `Date` in UTC |
| `getDaysUntil(from, to)` | Returns the number of days from one day of the week to the next occurrence of another |
| `isValid(value)` | Checks whether a value is a day of the week (an integer from 1 to 7 as in ISO 8601) |
| `isWeekend(dayOfWeek, options?)` | Checks whether a day of the week is on the weekend |
| `list(options?)` | Returns the 7 days of the week, in order from the first day of the week |
| `now(options?)` | Returns today's day of the week |

#### `MonthDay`

A month and day without a year, as `'MM-DD'`.

| Function | Description |
| --- | --- |
| `compare(a, b, options?)` | Compares two month-days, counting from the first month of the year |
| `from(value, options?)` | Validates a string or object and converts it to a month-day |
| `fromCalendarDate(date)` | Returns the month-day of a date (same as `CalendarDate.toMonthDay`) |
| `fromDate(date)` | Returns the month-day of a `Date` in local time |
| `fromUtcDate(date)` | Returns the month-day of a `Date` in UTC |
| `getDayOfMonth(monthDay)` | Returns the day of a month-day |
| `getMonth(monthDay)` | Returns the month of a month-day |
| `isValid(value)` | Checks whether a value is a month-day in the `'MM-DD'` format that exists in some year |
| `now(options?)` | Returns today's month-day |
| `toCalendarDate(monthDay, year, options?)` | Converts a month-day to a date by specifying a year (same as `Year.toCalendarDate(year, monthDay)`) |

### Durations and partial dates

#### `Duration`

A length of time, as an integer number of milliseconds. To add one to a time or a date-time, pass it as `Time.add(time, { milliseconds: duration })`.

| Function | Description |
| --- | --- |
| `between(start, end)` | Returns the difference between two dates, times, date-times, or timestamps in milliseconds (`end - start`) |
| `compare(a, b)` | Compares two durations |
| `from(value)` | Validates a number, string, or object and converts it to a duration (an integer number of milliseconds) |
| `isValid(value)` | Checks whether a value is a duration (a safe integer, including negative numbers) |
| `round(duration, options)` | Rounds a duration to a unit from years to milliseconds (such as working hours down to 15 minutes, race times to 1/100 second, or "about 3 years") |
| `toIsoString(duration)` | Converts a duration to an ISO 8601 string (`'PT1H30M'` for `5400000`, `'PT9.58S'` for `9580`) |
| `toParts(duration, options?)` | Splits a duration into years, months, weeks, days, hours, minutes, seconds, and milliseconds |

##### Splitting into years and months

Set `largestUnit` of `toParts` to `'year'` or `'month'`. Pass the start date as `relativeTo` to use the actual calendar. Without it, the result is an estimate based on 365-day years and 30-day months.

```ts
const start = CalendarDate.from('2024-10-15');
const contract = Duration.between(start, CalendarDate.from('2027-01-20'));
Duration.toParts(contract, { largestUnit: 'year', relativeTo: start }); // { years: 2, months: 3, days: 5, hours: 0, … }
```

`Duration.between` does not include the end date. To count April 1 to March 31 as exactly one year, pass the next day, April 1.

#### `PartialDate`

A date known only to the year or month, as `'YYYY'`, `'YYYY-MM'`, or `'YYYY-MM-DD'`.

| Function | Description |
| --- | --- |
| `compare(a, b)` | Compares two values in string order |
| `from(value, options?)` | Validates a number, string, or object and converts it to a partial date |
| `getDayOfMonth(partialDate)` | Returns the day of a partial date |
| `getMonth(partialDate)` | Returns the month of a partial date |
| `getPrecision(partialDate)` | Returns the precision of a partial date (year, month, or day) |
| `getRange(partialDate)` | Returns the range of dates that a partial date can refer to (both ends included) |
| `getYear(partialDate)` | Returns the year of a partial date |
| `isValid(value)` | Checks whether a value is in the `'YYYY'`, `'YYYY-MM'`, or `'YYYY-MM-DD'` format and exists |

### Ranges

#### `DateRange`

A range of dates, as `{ start, end }` with the end date included.

| Function | Description |
| --- | --- |
| `compare(a, b)` | Compares two ranges (by start, then by end) |
| `contains(range, value)` | Checks whether a date or date-time is in the range (both ends included) |
| `countDays(range)` | Returns the number of days in the range (both ends included; 7 for 12/1 to 12/7) |
| `equals(a, b)` | Checks whether two ranges are equal (ranges are objects, so they cannot be compared with `===`) |
| `from(value, options?)` | Validates an object or string and converts it to a range of dates |
| `getExclusiveEnd(range)` | Returns the day after the end of the range (for comparisons that exclude the end) |
| `getIntersection(a, b)` | Returns the overlapping part of two ranges |
| `isValid(value)` | Checks whether a value has the form `{ start, end }`, where each is a date or `null` and `start <= end` |
| `iterate(range)` | Iterates over the dates in the range, one day at a time (both ends included) |
| `overlaps(a, b)` | Checks whether two ranges overlap (share at least one day) |
| `toDateTimeRange(range)` | Converts a range of dates to a range of date-times that excludes its end (the reverse of `DateTimeRange.toDateRange`) |
| `toIsoString(range)` | Converts a range to an ISO 8601 interval string (`'2026-12-01/2026-12-07'`) |
| `toYearMonthRange(range, options?)` | Returns the range of months that a range of dates covers (`2026-04–2026-06` for `2026-04-15–2026-06-10`) |

#### `YearMonthRange`

A range of months, as `{ start, end }` with the end month included.

| Function | Description |
| --- | --- |
| `compare(a, b)` | Compares two ranges (by start, then by end) |
| `contains(range, value, options?)` | Checks whether a year-month, date, or date-time is in the range (both ends included) |
| `countMonths(range)` | Returns the number of months in the range (both ends included; 12 for 2026-04 to 2027-03) |
| `equals(a, b)` | Checks whether two ranges are equal (ranges are objects, so they cannot be compared with `===`) |
| `from(value, options?)` | Validates an object or string and converts it to a range of year-months |
| `getExclusiveEnd(range)` | Returns the month after the end of the range (for comparisons that exclude the end; `year_month < getExclusiveEnd(r)`) |
| `getIntersection(a, b)` | Returns the overlapping part of two ranges |
| `isValid(value)` | Checks whether a value has the form `{ start, end }`, where each is a year-month or `null` and `start <= end` |
| `iterate(range)` | Iterates over the year-months in the range, one month at a time (both ends included) |
| `overlaps(a, b)` | Checks whether two ranges overlap (share at least one month) |
| `toDateRange(range, options?)` | Converts a range of year-months to a range of dates |
| `toIsoString(range)` | Converts a range to an ISO 8601 interval string (`'2026-04/2027-03'`) |

#### `TimeRange`

A time slot that repeats every day, as `{ start, end }` with the end time excluded. An end before the start goes past midnight (`22:00`–`02:00`), and an end equal to the start means 24 hours.

| Function | Description |
| --- | --- |
| `contains(range, value, options?)` | Checks whether a time, or the time of a date-time, is in the range (end excluded) |
| `crossesMidnight(range)` | Checks whether a range crosses midnight (continues past 24:00) |
| `equals(a, b)` | Checks whether the values of two ranges are the same |
| `from(value, options?)` | Validates an object and converts it to a range of times |
| `getDuration(range)` | Returns the length of the range in milliseconds (14400000, or 4 hours, for 22:00 to 02:00) |
| `isValid(value)` | Checks whether a value has the form `{ start, end }`, where each is a time or `null` |
| `iterate(range, step, options?)` | Iterates over the times in the range at a fixed interval (end excluded) |
| `overlaps(a, b)` | Checks whether two ranges overlap (ranges that only touch do not overlap) |
| `toDateTimeRange(range, date)` | Converts a range of times to a range of date-times by specifying a date |
| `toExtended(range)` | Converts a range to extended times so that the end is after the start (for display) |

#### `DateTimeRange`

A range of date-times, as `{ start, end }` with the end excluded.

| Function | Description |
| --- | --- |
| `compare(a, b)` | Compares two ranges (by start, then by end) |
| `contains(range, dateTime, options?)` | Checks whether a date-time is in the range (end excluded) |
| `equals(a, b)` | Checks whether two ranges are equal (ranges are objects, so they cannot be compared with `===`) |
| `from(value, options?)` | Validates an object or string and converts it to a range of date-times |
| `getDuration(range)` | Returns the length of the range in milliseconds |
| `getDurationInTimeRange(range, timeRange)` | Returns how much of the range falls within a daily time slot, in milliseconds |
| `getIntersection(a, b)` | Returns the overlapping part of two ranges |
| `isValid(value)` | Checks whether a value has the form `{ start, end }`, where each is a date-time or `null` and `start <= end` |
| `iterate(range, step, options?)` | Iterates over the date-times in the range at a fixed interval (end excluded) |
| `overlaps(a, b)` | Checks whether two ranges overlap (such as double bookings) |
| `splitByDate(range, options?)` | Splits a range by date (for daily totals) |
| `toDateRange(range)` | Returns the range of dates that a range of date-times covers (the reverse of `DateRange.toDateTimeRange`) |
| `toIsoString(range)` | Converts a range to an ISO 8601 interval string (`'2026-12-03T20:00:00/2026-12-04T06:00:00'`) |

## License

MIT
