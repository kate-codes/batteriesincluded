import React from 'react'
import { DEFAULT_SYMBOL_SIZE, SymbolProps } from './SymbolProps'

const BulbSymbol: React.FC<SymbolProps> = ({ size = DEFAULT_SYMBOL_SIZE }) => (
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
        <circle cx="24" cy="24" r="10" />
        <line x1="17" y1="17" x2="31" y2="31" />
        <line x1="17" y1="31" x2="31" y2="17" />
    </svg>
)

export default BulbSymbol
