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

### Fiscal years and quarters

#### `FiscalYear`

A fiscal year, as a number. It starts in April by default; change this with `startMonth` and `naming`.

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

#### `Quarter`

A quarter number, from 1 to 4.

| Function | Description |
| --- | --- |
| `getMonths(quarter, options?)` | The months in the quarter |
| `isValid(value)` | Whether the value is a quarter number (an integer from 1 to 4) |

### Times and date-times

#### `Time`

A time of day, as `'HH:mm:ss'` (to the second).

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
| `isValid(value)` | Whether the value is a time in the stored form (`'HH:mm:ss'`) from 00:00:00 to 23:59:59 |
| `now(options?)` | The current time |
| `round(time, options)` | Rounds to an increment of hours, minutes, or seconds (reservation slots, the `step` of an input) |
| `toDate(time, date?)` | A local `Date` |
| `toDateTime(time, date)` | Combines the time with a date into a date-time (same as `CalendarDate.toDateTime(date, time)`) |
| `toUtcDate(time, date?)` | A UTC `Date` |

#### `ExtendedTime`

A time past 24:00, such as `'25:30:00'` for 1:30 the next morning (up to `'47:59:59'`).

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
| `isValid(value)` | Whether the value is a time in the stored form (`'HH:mm:ss'`) from 00:00:00 to 47:59:59 |
| `toDateTime(extendedTime, date)` | Combines with a base date into a date-time |
| `toTime(extendedTime)` | The time wrapped at 24 hours (`'25:30:00'` is `'01:30:00'`) |

#### `DateTime`

A date-time without a time zone, as `'YYYY-MM-DDTHH:mm:ss'`.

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
| `isValid(value)` | Whether the value is a date-time in the stored form (`'YYYY-MM-DDTHH:mm:ss'`) that exists |
| `now(options?)` | The current date-time |
| `round(dateTime, options)` | Rounds to an increment of hours, minutes, or seconds (every 15 minutes, for example) |
| `toCalendarDate(dateTime, options?)` | The date of the date-time (`dayStartHour` moves the start of a day) |
| `toDate(dateTime, options?)` | A `Date` (an instant) for the wall-clock date-time of a place |
| `toTime(dateTime)` | The time part |
| `toUtcDate(dateTime)` | A `Date` for the date-time read as UTC |

#### `Instant`

A timestamp, as a UTC string with milliseconds (`'YYYY-MM-DDTHH:mm:ss.sssZ'`).

| Function | Description |
| --- | --- |
| `add(instant, duration)` | Adds elapsed time (negative numbers subtract) |
| `compare(a, b)` | Compares two instants |
| `from(value, options?)` | Validates a value and makes an instant |
| `isValid(value)` | Whether the value is an instant in the stored form (`'YYYY-MM-DDTHH:mm:ss.sssZ'`) that exists |
| `now()` | The current instant |
| `toDate(instant)` | A `Date` |
| `toDateTime(instant, options?)` | The wall-clock date-time of a place (same as `DateTime.from(i, { timeZone })`) |
| `toEpochMilliseconds(instant)` | Milliseconds since the epoch (1970-01-01T00:00:00Z) |

### Repeating values

#### `Month`

A month without a year, as a number from 1 to 12.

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

#### `DayOfWeek`

A day of the week, as a number from 1 (Monday) to 7 (Sunday).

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

#### `MonthDay`

A month and day without a year, as `'MM-DD'`.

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

### Durations and partial dates

#### `Duration`

A length of time, as an integer number of milliseconds. To add one to a time or a date-time, pass it as `Time.add(time, { milliseconds: duration })`.

| Function | Description |
| --- | --- |
| `between(start, end)` | The difference between two dates, times, date-times, or instants, in milliseconds (`end - start`) |
| `compare(a, b)` | Compares two durations |
| `from(value)` | Validates a number, a string, or an object and makes a duration (an integer of milliseconds); anything finer than a millisecond is dropped |
| `isValid(value)` | Whether the value is a duration (a safe integer; negative numbers allowed) |
| `round(duration, options)` | Rounds to a unit from years to milliseconds (work hours down to 15 minutes, or a race time to 1/100 second, for example). Rounds half up by default |
| `toIsoString(duration)` | An ISO 8601 duration string (`5400000` is `'PT1H30M'`, `9580` is `'PT9.58S'`) |
| `toParts(duration, options?)` | Splits into years, months, weeks, days, hours, minutes, seconds, and milliseconds (`largestUnit` sets the largest unit, hours by default; `smallestUnit` rounds to that unit) |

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
| `compare(a, b)` | Compares two partial dates in string order |
| `from(value, options?)` | Validates a number, a string, or an object and makes a partial date |
| `getDayOfMonth(partialDate)` | The day of the month (`undefined` if not known) |
| `getMonth(partialDate)` | The month number (`undefined` if not known) |
| `getPrecision(partialDate)` | The precision (`'year'`, `'month'`, or `'day'`) |
| `getRange(partialDate)` | The range of dates the value can mean (both ends included) |
| `getYear(partialDate)` | The year number |
| `isValid(value)` | Whether the value is `'YYYY'`, `'YYYY-MM'`, or `'YYYY-MM-DD'` and exists |

### Ranges

#### `DateRange`

A range of dates, as `{ start, end }` with the end date included.

| Function | Description |
| --- | --- |
| `compare(a, b)` | Compares two ranges (by start, then by end) |
| `contains(range, value)` | Whether a date or date-time is in the range (both ends included) |
| `countDays(range)` | The number of days (both ends included; 12/1–12/7 is 7) |
| `equals(a, b)` | Whether two ranges are equal (ranges are objects, so `===` does not work) |
| `from(value, options?)` | Validates an object or an ISO 8601 interval string and makes a date range (`excludeEnd` leaves out the end date) |
| `getExclusiveEnd(range)` | The day after the end (for comparisons that exclude the end) |
| `getIntersection(a, b)` | The overlapping part of two ranges |
| `isValid(value)` | Whether the value is `{ start, end }` with dates or `null`, and `start <= end` |
| `iterate(range)` | Yields the dates in the range, one day at a time (both ends included) |
| `overlaps(a, b)` | Whether two ranges share at least one day |
| `toDateTimeRange(range)` | Converts to a date-time range that excludes the end (the reverse of `DateTimeRange.toDateRange`) |
| `toIsoString(range)` | An ISO 8601 interval string (`'2026-12-01/2026-12-07'`) |
| `toYearMonthRange(range, options?)` | The months the range covers (`2026-04-15`–`2026-06-10` is `2026-04`–`2026-06`) |

#### `YearMonthRange`

A range of months, as `{ start, end }` with the end month included.

| Function | Description |
| --- | --- |
| `compare(a, b)` | Compares two ranges (by start, then by end) |
| `contains(range, value, options?)` | Whether a year-month, date, or date-time is in the range (both ends included) |
| `countMonths(range)` | The number of months (both ends included; 2026-04–2027-03 is 12) |
| `equals(a, b)` | Whether two ranges are equal (ranges are objects, so `===` does not work) |
| `from(value, options?)` | Validates an object or an ISO 8601 interval string and makes a year-month range (`excludeEnd` leaves out the end month) |
| `getExclusiveEnd(range)` | The month after the end (for comparisons that exclude the end) |
| `getIntersection(a, b)` | The overlapping part of two ranges |
| `isValid(value)` | Whether the value is `{ start, end }` with year-months or `null`, and `start <= end` |
| `iterate(range)` | Yields the year-months in the range, one month at a time (both ends included) |
| `overlaps(a, b)` | Whether two ranges share at least one month |
| `toDateRange(range, options?)` | Converts to a date range (`closingDay` gives the billing periods) |
| `toIsoString(range)` | An ISO 8601 interval string (`'2026-04/2027-03'`) |

#### `TimeRange`

A time slot that repeats every day, as `{ start, end }` with the end time excluded. An end before the start goes past midnight (`22:00`–`02:00`), and an end equal to the start means 24 hours.

| Function | Description |
| --- | --- |
| `contains(range, value, options?)` | Whether a time, or the time of a date-time, is in the range (the end is excluded unless `includeEnd` is set) |
| `crossesMidnight(range)` | Whether the range goes past midnight |
| `equals(a, b)` | Whether two ranges have the same values |
| `from(value, options?)` | Validates an object and makes a time range |
| `getDuration(range)` | The length in milliseconds (22:00–02:00 is 4 hours, 14400000) |
| `isValid(value)` | Whether the value is `{ start, end }` with times or `null` |
| `iterate(range, step, options?)` | Yields times at a fixed step (the end is excluded unless `includeEnd` is set) |
| `overlaps(a, b)` | Whether two ranges overlap for some length of time (touching ends do not overlap) |
| `toDateTimeRange(range, date)` | The date-time range on a given day |
| `toExtended(range)` | The range in extended times, so that the end comes after the start (for display) |

#### `DateTimeRange`

A range of date-times, as `{ start, end }` with the end excluded.

| Function | Description |
| --- | --- |
| `compare(a, b)` | Compares two ranges (by start, then by end) |
| `contains(range, dateTime, options?)` | Whether a date-time is in the range (the end is excluded unless `includeEnd` is set) |
| `equals(a, b)` | Whether two ranges are equal (ranges are objects, so `===` does not work) |
| `from(value, options?)` | Validates an object or an ISO 8601 interval string and makes a date-time range |
| `getDuration(range)` | The length in milliseconds |
| `getDurationInTimeRange(range, timeRange)` | The part of the range that falls in a daily time range, in milliseconds (night hours of a shift) |
| `getIntersection(a, b)` | The overlapping part of two ranges |
| `isValid(value)` | Whether the value is `{ start, end }` with date-times or `null`, and `start <= end` |
| `iterate(range, step, options?)` | Yields date-times at a fixed step (the end is excluded unless `includeEnd` is set) |
| `overlaps(a, b)` | Whether two ranges overlap (reservations, for example) |
| `splitByDate(range, options?)` | Splits the range by day (for daily totals) |
| `toDateRange(range)` | The dates the range covers (the reverse of `DateRange.toDateTimeRange`) |
| `toIsoString(range)` | An ISO 8601 interval string (`'2026-12-03T20:00:00/2026-12-04T06:00:00'`) |

## License

MIT
