import {
  assertBounded,
  compareRanges,
  intersectExclusive,
  isRangeOf,
  readRangeInput,
  splitIsoInterval,
  toStepSeconds,
} from './_range';

describe('_range', () => {
  it('splitIsoInterval は ISO 8601 の範囲を分け、`..` を null にする', () => {
    expect(splitIsoInterval('a/b')).toEqual(['a', 'b']);
    expect(splitIsoInterval('../b')).toEqual([null, 'b']);
    expect(splitIsoInterval('a/..')).toEqual(['a', null]);
    expect(splitIsoInterval('a/')).toBeUndefined();
    expect(splitIsoInterval('/b')).toBeUndefined();
    expect(splitIsoInterval('a')).toBeUndefined();
    expect(splitIsoInterval('a/b/c')).toBeUndefined();
  });

  it('readRangeInput は undefined・省略を null にし、形が違えば RangeError', () => {
    expect(readRangeInput({}, 'X', 'e', false)).toEqual({
      start: null,
      end: null,
    });
    expect(() => readRangeInput('a/b', 'X', 'e', false)).toThrow(RangeError);
    expect(() => readRangeInput(null, 'X', 'e', true)).toThrow(RangeError);
    expect(() => readRangeInput('a', 'X', 'e', true)).toThrow(
      'Invalid X: "a". Expected e.',
    );
  });

  it('isRangeOf は形と順を確かめる', () => {
    const isItem = (v: unknown) => typeof v === 'string';
    expect(isRangeOf({ start: 'a', end: 'b' }, isItem, true)).toBe(true);
    expect(isRangeOf({ start: 'b', end: 'a' }, isItem, true)).toBe(false);
    expect(isRangeOf({ start: 'b', end: 'a' }, isItem, false)).toBe(true);
    expect(isRangeOf({ start: null, end: null }, isItem, true)).toBe(true);
    expect(isRangeOf({ start: 'a' }, isItem, true)).toBe(false);
    expect(isRangeOf({ start: 1, end: null }, isItem, true)).toBe(false);
    expect(isRangeOf('a/b', isItem, true)).toBe(false);
    expect(isRangeOf(null, isItem, true)).toBe(false);
  });

  it('assertBounded は開いた範囲で RangeError', () => {
    expect(() => assertBounded({ start: 'a', end: null }, 'X')).toThrow(
      RangeError,
    );
    expect(() => assertBounded({ start: null, end: 'a' }, 'X')).toThrow(
      RangeError,
    );
    expect(() => assertBounded({ start: 'a', end: 'b' }, 'X')).not.toThrow();
  });

  it('compareRanges は null の始まりを最も前、null の終わりを最も後にする', () => {
    const r = (start: string | null, end: string | null) => ({ start, end });
    expect(compareRanges(r(null, 'b'), r('a', 'b'))).toBe(-1);
    expect(compareRanges(r('a', 'b'), r(null, 'b'))).toBe(1);
    expect(compareRanges(r('a', null), r('a', 'z'))).toBe(1);
    expect(compareRanges(r('a', 'z'), r('a', null))).toBe(-1);
    expect(compareRanges(r(null, null), r(null, null))).toBe(0);
    expect(compareRanges(r('a', 'b'), r('a', 'c'))).toBe(-1);
  });

  it('intersectExclusive は開いた範囲どうしも扱う', () => {
    expect(
      intersectExclusive({ start: null, end: 'b' }, { start: 'a', end: null }),
    ).toEqual({ start: 'a', end: 'b' });
    expect(
      intersectExclusive(
        { start: null, end: null },
        { start: null, end: null },
      ),
    ).toEqual({ start: null, end: null });
  });

  it('toStepSeconds は正の整数の長さだけを受け付ける', () => {
    const keys = { hours: 3600, minutes: 60 };
    expect(toStepSeconds({ hours: 1, minutes: 30 }, keys)).toBe(5400);
    expect(toStepSeconds({ hours: 1, minutes: -30 }, keys)).toBe(1800);
    expect(toStepSeconds({ milliseconds: 5_400_000 }, keys)).toBe(5400);
    expect(toStepSeconds({ hours: 1, milliseconds: -60_000 }, keys)).toBe(3540);
    expect(() => toStepSeconds({ milliseconds: 1500 }, keys)).toThrow(
      RangeError,
    );
    expect(() => toStepSeconds({ hours: 1, milliseconds: 0.5 }, keys)).toThrow(
      RangeError,
    );
    expect(() => toStepSeconds({ milliseconds: 0 }, keys)).toThrow(RangeError);
    expect(() => toStepSeconds({ milliseconds: -1000 }, keys)).toThrow(
      RangeError,
    );
    expect(() => toStepSeconds({}, keys)).toThrow(RangeError);
    expect(() => toStepSeconds({ minutes: 0 }, keys)).toThrow(RangeError);
    expect(() => toStepSeconds({ minutes: 1.5 }, keys)).toThrow(RangeError);
    expect(() => toStepSeconds({ minutes: Number.NaN }, keys)).toThrow(
      RangeError,
    );
    expect(() =>
      toStepSeconds(null as unknown as Record<string, number>, keys),
    ).toThrow(RangeError);
  });
});
