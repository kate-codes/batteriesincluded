import React from 'react'
import { DEFAULT_SYMBOL_SIZE, SymbolProps } from './SymbolProps'

const SwitchSymbol: React.FC<SymbolProps> = ({ size = DEFAULT_SYMBOL_SIZE }) => (
    <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
    >
        <line x1="2" y1="24" x2="14" y2="24" />
        <line x1="34" y1="24" x2="46" y2="24" />
        <line x1="16" y1="24" x2="33" y2="12" />
        <circle cx="14" cy="24" r="2.5" fill="currentColor" />
        <circle cx="34" cy="24" r="2.5" fill="currentColor" />
    </svg>
)

export default SwitchSymbol
