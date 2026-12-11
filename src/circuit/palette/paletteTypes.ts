import React from 'react'
import { SymbolProps } from './symbols'

export interface PaletteComponentDefinition {
    id: string
    label: string
    category: string
    Symbol: React.FC<SymbolProps>
}

export const CIRCUIT_COMPONENT_DRAG_MIME = 'application/x-circuit-component'
