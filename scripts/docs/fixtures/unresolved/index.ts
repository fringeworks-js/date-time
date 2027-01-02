import type { Hidden } from './internal';

/** 公開していない型を返す */
export function getHidden(value: string): Hidden<string> {
  return { value };
}
