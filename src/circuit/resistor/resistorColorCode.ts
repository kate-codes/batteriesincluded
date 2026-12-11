export type ResistorBandColor =
    | 'black'
    | 'brown'
    | 'red'
    | 'orange'
    | 'yellow'
    | 'green'
    | 'blue'
    | 'violet'
    | 'grey'
    | 'white'
    | 'gold'
    | 'silver'

export const BAND_COLOR_HEX: Record<ResistorBandColor, string> = {
    black: '#2b2b2b',
    brown: '#8a5a3c',
    red: '#e53935',
    orange: '#fb8c00',
    yellow: '#fdd835',
    green: '#43a047',
    blue: '#1e88e5',
    violet: '#8e24aa',
    grey: '#9e9e9e',
    white: '#f5f5f5',
    gold: '#cda434',
    silver: '#c0c0c0',
}

export const BAND_COLOR_LABELS: Record<ResistorBandColor, string> = {
    black: 'Black',
    brown: 'Brown',
    red: 'Red',
    orange: 'Orange',
    yellow: 'Yellow',
    green: 'Green',
    blue: 'Blue',
    violet: 'Violet',
    grey: 'Grey',
    white: 'White',
    gold: 'Gold',
    silver: 'Silver',
}

/** Index = the digit (0-9) it represents. */
export const DIGIT_BAND_COLORS: ResistorBandColor[] = [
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
]

/** Index = exponent + 2, so silver (index 0) is x0.01 (10^-2) through white (index 11) at 10^9. */
export const MULTIPLIER_BAND_COLORS: ResistorBandColor[] = ['silver', 'gold', ...DIGIT_BAND_COLORS]

export interface ToleranceOption {
    color: ResistorBandColor
    percent: number
}

export const TOLERANCE_OPTIONS: ToleranceOption[] = [
    { color: 'brown', percent: 1 },
    { color: 'red', percent: 2 },
    { color: 'green', percent: 0.5 },
    { color: 'blue', percent: 0.25 },
    { color: 'violet', percent: 0.1 },
    { color: 'grey', percent: 0.05 },
    { color: 'gold', percent: 5 },
    { color: 'silver', percent: 10 },
]

export interface ResistorValue {
    ohms: number
    tolerancePercent: number
}

export const DEFAULT_RESISTOR_VALUE: ResistorValue = { ohms: 220, tolerancePercent: 5 }

function clamp(value: number, min: number, max: number): number {
    return Math.min(Math.max(value, min), max)
}

function nearestToleranceOption(percent: number): ToleranceOption {
    return TOLERANCE_OPTIONS.reduce((best, option) =>
        Math.abs(option.percent - percent) < Math.abs(best.percent - percent) ? option : best,
    )
}

function toMantissaExponent(ohms: number, significantDigits: number): { mantissa: number; exponent: number } {
    if (ohms <= 0) return { mantissa: 0, exponent: 0 }
    let exponent = Math.floor(Math.log10(ohms)) - (significantDigits - 1)
    let mantissa = Math.round(ohms / 10 ** exponent)
    // Rounding can carry the mantissa to one digit too many (e.g. 999.6 -> 1000) — bump the exponent instead.
    const maxMantissa = 10 ** significantDigits - 1
    if (mantissa > maxMantissa) {
        exponent += 1
        mantissa = Math.round(ohms / 10 ** exponent)
    }
    return { mantissa, exponent }
}

export function valueToBandColors(value: ResistorValue, bandCount: 4 | 5): ResistorBandColor[] {
    const significantDigits = bandCount === 4 ? 2 : 3
    const { mantissa, exponent } = toMantissaExponent(value.ohms, significantDigits)
    const digits = mantissa
        .toString()
        .padStart(significantDigits, '0')
        .split('')
        .map((digit) => Number(digit))
    const digitColors = digits.map((digit) => DIGIT_BAND_COLORS[digit])
    const multiplierColor = MULTIPLIER_BAND_COLORS[clamp(exponent, -2, 9) + 2]
    const toleranceColor = nearestToleranceOption(value.tolerancePercent).color
    return [...digitColors, multiplierColor, toleranceColor]
}

export function bandColorsToValue(colors: ResistorBandColor[]): ResistorValue {
    const significantDigits = colors.length - 2
    const digitColors = colors.slice(0, significantDigits)
    const multiplierColor = colors[significantDigits]
    const toleranceColor = colors[significantDigits + 1]

    const mantissa = Number(digitColors.map((color) => DIGIT_BAND_COLORS.indexOf(color)).join(''))
    const exponent = MULTIPLIER_BAND_COLORS.indexOf(multiplierColor) - 2
    const ohms = mantissa * 10 ** exponent
    const tolerancePercent = TOLERANCE_OPTIONS.find((option) => option.color === toleranceColor)?.percent ?? 5

    return { ohms, tolerancePercent }
}

function trimNumber(value: number): string {
    return Number(value.toFixed(2)).toString()
}

export function splitMagnitude(ohms: number): { displayValue: number; unit: 'Ω' | 'kΩ' | 'MΩ' | 'GΩ' } {
    if (ohms >= 1e9) return { displayValue: ohms / 1e9, unit: 'GΩ' }
    if (ohms >= 1e6) return { displayValue: ohms / 1e6, unit: 'MΩ' }
    if (ohms >= 1e3) return { displayValue: ohms / 1e3, unit: 'kΩ' }
    return { displayValue: ohms, unit: 'Ω' }
}

export function formatOhms(ohms: number): string {
    const { displayValue, unit } = splitMagnitude(ohms)
    return `${trimNumber(displayValue)} ${unit}`
}

export function formatResistorValue(value: ResistorValue): string {
    return `${formatOhms(value.ohms)} ±${trimNumber(value.tolerancePercent)}%`
}
