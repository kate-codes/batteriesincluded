import React, { useId } from 'react'
import { BAND_COLOR_HEX, ResistorBandColor } from '../../resistor/resistorColorCode'
import { DEFAULT_SYMBOL_SIZE, SymbolProps } from './SymbolProps'

interface ResistorSymbolProps extends SymbolProps {
    /** Real axial resistors read as a tight cluster of digit/multiplier bands followed
     *  by a gap and one offset tolerance band — 4-band parts cluster 3 and offset the
     *  4th; 5-band parts cluster 4 and offset the 5th. Used only as a fallback when
     *  `bandColors` isn't given (draws every band in the theme color, not real colors). */
    bandCount?: 4 | 5
    /** A specific resistor instance's actual color-coded bands — when given, this drives
     *  both the band count (its length) and each band's real color, overriding `bandCount`. */
    bandColors?: ResistorBandColor[]
}

const BODY_X_START = 12
const BODY_X_END = 36
const BODY_Y_START = 16
const BODY_Y_END = 32
const BAND_WIDTH = 2.4

const BAND_X_POSITIONS: Record<4 | 5, number[]> = {
    4: [16, 20, 24, 32],
    5: [15, 18.5, 22, 25.5, 33],
}

const ResistorSymbol: React.FC<ResistorSymbolProps> = ({ size = DEFAULT_SYMBOL_SIZE, bandCount = 4, bandColors }) => {
    const clipId = useId()
    const effectiveBandCount = (bandColors?.length as 4 | 5 | undefined) ?? bandCount
    const positions = BAND_X_POSITIONS[effectiveBandCount]

    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 48 48"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <defs>
                <clipPath id={clipId}>
                    <rect
                        x={BODY_X_START}
                        y={BODY_Y_START}
                        width={BODY_X_END - BODY_X_START}
                        height={BODY_Y_END - BODY_Y_START}
                        rx="6"
                    />
                </clipPath>
            </defs>
            <line x1="2" y1="24" x2={BODY_X_START} y2="24" />
            <line x1={BODY_X_END} y1="24" x2="46" y2="24" />
            <rect
                x={BODY_X_START}
                y={BODY_Y_START}
                width={BODY_X_END - BODY_X_START}
                height={BODY_Y_END - BODY_Y_START}
                rx="6"
            />
            <g clipPath={`url(#${clipId})`}>
                {positions.map((x, index) => (
                    <rect
                        key={x}
                        x={x}
                        y={BODY_Y_START}
                        width={BAND_WIDTH}
                        height={BODY_Y_END - BODY_Y_START}
                        fill={bandColors ? BAND_COLOR_HEX[bandColors[index]] : 'currentColor'}
                        stroke="none"
                    />
                ))}
            </g>
        </svg>
    )
}

export default ResistorSymbol
