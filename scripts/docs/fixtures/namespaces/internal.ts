export type Brand<T, B extends string> = T & { readonly brand: B };
export type NoExtraKeys<T, S> = T & Record<Exclude<keyof T, keyof S>, never>;
export type DayOnly = Brand<string, 'DayOnly'>;
export type DayLike = Day | DayOnly;
type Day = import('./Day').Day;
