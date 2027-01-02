import type { CreateTypeReaderOptions } from './docs/createTypeReader';

/**
 * 公開用の JSON を作るときの、このパッケージだけの設定
 */
const docsConfig = {
  typeReplacements: {
    // Brand<string, 'CalendarDate'> は string
    Brand: 0,
    // NoExtraKeys<D, DurationLike> は DurationLike
    NoExtraKeys: 1,
  },
} satisfies CreateTypeReaderOptions;

export default docsConfig;
