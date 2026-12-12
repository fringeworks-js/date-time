import now from './now';

describe('now', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-12-03T11:30:45.678Z'));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('今の瞬間（ミリ秒まで）', () => {
    expect(now()).toBe('2026-12-03T11:30:45.678Z');
  });
});
