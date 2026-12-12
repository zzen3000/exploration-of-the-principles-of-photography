import { describe, expect, it } from 'vitest'
import { stepIndex } from './viewer'

describe('stepIndex', () => {
  it('moves forward and wraps at the end', () => {
    expect(stepIndex(0, 1, 4)).toBe(1)
    expect(stepIndex(3, 1, 4)).toBe(0)
  })

  it('moves backward and wraps at the start', () => {
    expect(stepIndex(0, -1, 4)).toBe(3)
    expect(stepIndex(2, -1, 4)).toBe(1)
  })

  it('stays put when only one photograph is visible', () => {
    expect(stepIndex(0, 1, 1)).toBe(0)
    expect(stepIndex(0, -1, 1)).toBe(0)
  })

  it('is stable over a full cycle', () => {
    let index = 0
    for (let step = 0; step < 4; step += 1) index = stepIndex(index, 1, 4)
    expect(index).toBe(0)
  })
})
