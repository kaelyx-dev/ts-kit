import { describe, expectTypeOf, it } from 'vitest'
import type { OneOf } from './one-of.types'

type Shape = { a: number; b: string; c: boolean }

// expectTypeOf is checked by "npm run typecheck", not at run time.
describe('OneOf', () => {
  it('accepts an object with exactly one key', () => {
    expectTypeOf<{ a: number }>().toExtend<OneOf<Shape>>()
    expectTypeOf<{ b: string }>().toExtend<OneOf<Shape>>()
    expectTypeOf<{ c: boolean }>().toExtend<OneOf<Shape>>()
  })

  it('accepts other keys explicitly set to undefined', () => {
    expectTypeOf<{ a: number; b: undefined }>().toExtend<OneOf<Shape>>()
  })

  it('rejects an object with more than one key', () => {
    expectTypeOf<{ a: number; b: string }>().not.toExtend<OneOf<Shape>>()
    expectTypeOf<{ a: number; b: string; c: boolean }>().not.toExtend<OneOf<Shape>>()
  })

  it('rejects an empty object', () => {
    // biome-ignore lint/complexity/noBannedTypes: an empty object type is the case under test
    expectTypeOf<{}>().not.toExtend<OneOf<Shape>>()
  })

  it('rejects a value of the wrong type', () => {
    expectTypeOf<{ a: string }>().not.toExtend<OneOf<Shape>>()
  })

  it('narrows to the chosen member with an "in" check', () => {
    const value = { b: 'x' } as OneOf<Shape>
    if ('b' in value && value.b !== undefined) {
      expectTypeOf(value.b).toEqualTypeOf<string>()
    }
  })

  it('is never for an empty object type', () => {
    // biome-ignore lint/complexity/noBannedTypes: an empty object type is the case under test
    expectTypeOf<OneOf<{}>>().toBeNever()
  })
})
