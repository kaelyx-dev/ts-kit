// Public standalone type OneOf.
// Every exported name must start with "OneOf".

/**
 * Represents a type where exactly one property of the given type `T` is required, and all other properties are optional and must be `never`.
 *
 * @example
 * ```ts
 * const value: OneOf<{ a: number; b: string }> = ...
 * ```
 *
 * @category types
 */
export type OneOf<T> = {
  [K in keyof T]: Pick<T, K> & { [O in Exclude<keyof T, K>]?: never }
}[keyof T]
