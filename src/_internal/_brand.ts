/**
 * ブランド型の印
 */
declare const brand: unique symbol;

/**
 * 決まった形であることを確かめた値の型（ブランド型）\
 * 値そのものは素の文字列のままで、型の上だけで区別する
 */
export type Brand<T, B extends string> = T & { readonly [brand]: B };
