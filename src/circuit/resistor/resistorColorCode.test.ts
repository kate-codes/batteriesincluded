import { describe, expect, it } from 'vitest'
import {
    bandColorsToValue,
    DIGIT_BAND_COLORS,
    formatOhms,
    MULTIPLIER_BAND_COLORS,
    ResistorValue,
    TOLERANCE_OPTIONS,
    valueToBandColors,
} from './resistorColorCode'

describe('valueToBandColors', () => {
    it('encodes 220Ω ±5% as a 4-band resistor (red-red-brown-gold)', () => {
        expect(valueToBandColors({ ohms: 220, tolerancePercent: 5 }, 4)).toEqual(['red', 'red', 'brown', 'gold'])
    })

    it('encodes 4700Ω ±5% as a 4-band resistor (yellow-violet-red-gold)', () => {
        expect(valueToBandColors({ ohms: 4700, tolerancePercent: 5 }, 4)).toEqual(['yellow', 'violet', 'red', 'gold'])
    })

    it('encodes 4700Ω ±5% as a 5-band resistor (yellow-violet-black-brown-gold)', () => {
        expect(valueToBandColors({ ohms: 4700, tolerancePercent: 5 }, 5)).toEqual([
            'yellow',
            'violet',
            'black',
            'brown',
            'gold',
        ])
    })

    it('encodes 10kΩ ±5% as a 4-band resistor (brown-black-orange-gold)', () => {
        expect(valueToBandColors({ ohms: 10_000, tolerancePercent: 5 }, 4)).toEqual([
            'brown',
            'black',
            'orange',
            'gold',
        ])
    })

    it('encodes 1MΩ ±1% as a 4-band resistor (brown-black-green-brown)', () => {
        expect(valueToBandColors({ ohms: 1_000_000, tolerancePercent: 1 }, 4)).toEqual([
            'brown',
            'black',
            'green',
            'brown',
        ])
    })
})

describe('bandColorsToValue', () => {
    it('decodes red-red-brown-gold back to 220Ω ±5%', () => {
        expect(bandColorsToValue(['red', 'red', 'brown', 'gold'])).toEqual({ ohms: 220, tolerancePercent: 5 })
    })

    const roundTripCases: ResistorValue[] = [
        { ohms: 220, tolerancePercent: 5 },
        { ohms: 4700, tolerancePercent: 5 },
        { ohms: 10_000, tolerancePercent: 1 },
        { ohms: 1_000_000, tolerancePercent: 0.5 },
    ]

    it.each(roundTripCases)('round-trips %o through 4-band colors', (value) => {
        expect(bandColorsToValue(valueToBandColors(value, 4))).toEqual(value)
    })

    it.each(roundTripCases)('round-trips %o through 5-band colors', (value) => {
        expect(bandColorsToValue(valueToBandColors(value, 5))).toEqual(value)
    })
})

// The three band tables below are the actual source of truth for every conversion in
// this module — asserting them against the EIA sequence directly (not just through a
// few example values) catches a mis-ordered or swapped color immediately, rather than
// only on whichever digits happen to appear in the handful of examples above.
describe('canonical color sequences (EIA color band system)', () => {
    it('orders the ten digit colors black(0) through white(9)', () => {
        expect(DIGIT_BAND_COLORS).toEqual([
            'black',
            'brown',
            'red',
            'orange',
            'yellow',
            'green',
            'blue',
            'violet',
            'grey',
            'white',
        ])
    })

    it('orders the multiplier colors silver(×0.01) through white(×10^9)', () => {
        expect(MULTIPLIER_BAND_COLORS).toEqual([
            'silver',
            'gold',
            'black',
            'brown',
            'red',
            'orange',
            'yellow',
            'green',
            'blue',
            'violet',
            'grey',
            'white',
        ])
    })

    it('orders the eight standard tolerance colors with their correct percentages', () => {
        expect(TOLERANCE_OPTIONS).toEqual([
            { color: 'brown', percent: 1 },
            { color: 'red', percent: 2 },
            { color: 'green', percent: 0.5 },
            { color: 'blue', percent: 0.25 },
            { color: 'violet', percent: 0.1 },
            { color: 'grey', percent: 0.05 },
            { color: 'gold', percent: 5 },
            { color: 'silver', percent: 10 },
        ])
    })
})

describe('valueToBandColors exhaustively covers every band color', () => {
    // Digit 0 can never be the leading (first) significant-figure band for a real
    // positive resistance — a standard code always normalizes so the first digit is
    // 1-9 — so the leading-digit case below only covers 1-9, which is correct, not a gap.
    it.each(DIGIT_BAND_COLORS.map((color, digit) => [digit, color] as const).slice(1))(
        'digit %i (%s) appears correctly as the first band',
        (digit, color) => {
            const ohms = digit * 10 // e.g. 30 -> digits [3, 0]
            expect(valueToBandColors({ ohms, tolerancePercent: 5 }, 4)[0]).toBe(color)
        },
    )

    it.each(DIGIT_BAND_COLORS.map((color, digit) => [digit, color] as const))(
        'digit %i (%s) appears correctly as the second band',
        (digit, color) => {
            const ohms = 10 + digit // e.g. 13 -> digits [1, 3]
            expect(valueToBandColors({ ohms, tolerancePercent: 5 }, 4)[1]).toBe(color)
        },
    )

    it.each(MULTIPLIER_BAND_COLORS.map((color, index) => [index - 2, color] as const))(
        'exponent %i (%s) appears correctly as the multiplier band',
        (exponent, color) => {
            const ohms = 10 * 10 ** exponent // mantissa 10 -> digits [1, 0] regardless of exponent
            expect(valueToBandColors({ ohms, tolerancePercent: 5 }, 4)[2]).toBe(color)
        },
    )

    it.each(TOLERANCE_OPTIONS)('tolerance ±$percent% ($color) appears correctly as the tolerance band', ({ color, percent }) => {
        expect(valueToBandColors({ ohms: 220, tolerancePercent: percent }, 4)[3]).toBe(color)
    })
})

describe('formatOhms', () => {
    it('formats sub-kilohm values in ohms', () => {
        expect(formatOhms(220)).toBe('220 Ω')
    })

    it('formats kilohm values', () => {
        expect(formatOhms(4700)).toBe('4.7 kΩ')
    })

    it('formats megohm values', () => {
        expect(formatOhms(1_000_000)).toBe('1 MΩ')
    })
})
