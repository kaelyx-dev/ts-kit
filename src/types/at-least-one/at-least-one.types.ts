// Public standalone type AtLeastOne.
// Every exported name must start with "AtLeastOne".

/**
 * Ensures that at least one property of the given type is present.
 *
 * @example
 * ```ts
 * const value: AtLeastOne<{ a: number; b: string }> = { a: 1 };
 * ```
 *
 * @category types
 */
export type AtLeastOne<T> = {
  [K in keyof T]: Pick<T, K> & Partial<Omit<T, K>>;
}[keyof T];
