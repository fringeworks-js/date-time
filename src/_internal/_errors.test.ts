import { describeValue } from './_errors';

describe('describeValue', () => {
  it('文字列は "..." で囲む', () => {
    expect(describeValue('2026-02-30')).toBe('"2026-02-30"');
  });

  it('Date は ISO 8601 の文字列、正しくない Date は Invalid Date', () => {
    expect(describeValue(new Date('2026-12-03T00:00:00Z'))).toBe(
      '2026-12-03T00:00:00.000Z',
    );
    expect(describeValue(new Date(Number.NaN))).toBe('Invalid Date');
  });

  it('オブジェクトは JSON、JSON にできないものは String で表す', () => {
    expect(describeValue({ year: 2026, month: 13 })).toBe(
      '{"year":2026,"month":13}',
    );
    const circular: Record<string, unknown> = {};
    circular.self = circular;
    expect(describeValue(circular)).toBe('[object Object]');
  });

  it('そのほかの値は String で表す', () => {
    expect(describeValue(undefined)).toBe('undefined');
    expect(describeValue(1.5)).toBe('1.5');
  });

  it('長い値は切り詰める', () => {
    expect(describeValue('x'.repeat(100))).toBe(`"${'x'.repeat(59)}...`);
  });
});
