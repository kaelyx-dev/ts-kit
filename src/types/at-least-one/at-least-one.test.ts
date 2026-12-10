import { describe, expectTypeOf, it } from 'vitest'
import type { AtLeastOne } from './at-least-one.types'

type Shape = { a: number; b: string; c: boolean }

// expectTypeOf is checked by "npm run typecheck", not at run time.
describe('AtLeastOne', () => {
  it('accepts an object with one key', () => {
    expectTypeOf<{ a: number }>().toExtend<AtLeastOne<Shape>>()
    expectTypeOf<{ b: string }>().toExtend<AtLeastOne<Shape>>()
    expectTypeOf<{ c: boolean }>().toExtend<AtLeastOne<Shape>>()
  })

  it('accepts an object with more than one key', () => {
    expectTypeOf<{ a: number; b: string }>().toExtend<AtLeastOne<Shape>>()
    expectTypeOf<{ a: number; b: string; c: boolean }>().toExtend<AtLeastOne<Shape>>()
  })

  it('rejects an empty object', () => {
    // biome-ignore lint/complexity/noBannedTypes: an empty object type is the case under test
    expectTypeOf<{}>().not.toExtend<AtLeastOne<Shape>>()
  })

  it('rejects an object where every key is optional', () => {
    expectTypeOf<Partial<Shape>>().not.toExtend<AtLeastOne<Shape>>()
  })

  it('rejects a value of the wrong type', () => {
    expectTypeOf<{ a: string }>().not.toExtend<AtLeastOne<Shape>>()
    expectTypeOf<{ a: number; b: number }>().not.toExtend<AtLeastOne<Shape>>()
  })

  it('is never for an empty object type', () => {
    // biome-ignore lint/complexity/noBannedTypes: an empty object type is the case under test
    expectTypeOf<AtLeastOne<{}>>().toBeNever()
  })
})
