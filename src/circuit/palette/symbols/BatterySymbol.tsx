import React from 'react'
import { DEFAULT_SYMBOL_SIZE, SymbolProps } from './SymbolProps'

const BatterySymbol: React.FC<SymbolProps> = ({ size = DEFAULT_SYMBOL_SIZE }) => (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth={2}>
        <line x1="2" y1="24" x2="14" y2="24" />
        <line x1="14" y1="10" x2="14" y2="38" strokeWidth={3} />
        <line x1="20" y1="16" x2="20" y2="32" strokeWidth={7} />
        <line x1="26" y1="10" x2="26" y2="38" strokeWidth={3} />
        <line x1="32" y1="16" x2="32" y2="32" strokeWidth={7} />
        <line x1="32" y1="24" x2="46" y2="24" />
    </svg>
)

export default BatterySymbol
