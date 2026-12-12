import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    coverage: { enabled: true },
    // ローカルの日時を使うテストの結果が、手元と CI で変わらないようにする
    env: { TZ: 'Asia/Tokyo' },
  },
});
