export type PaletteAnchor = 'left' | 'top' | 'right' | 'bottom'

export interface CircuitSettings {
    paletteAnchor: PaletteAnchor
}

export const DEFAULT_CIRCUIT_SETTINGS: CircuitSettings = {
    paletteAnchor: 'left',
}
