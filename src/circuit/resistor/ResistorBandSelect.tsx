import React from 'react'
import { Box, MenuItem, Select, SelectChangeEvent, Stack, Typography } from '@mui/material'
import {
    BAND_COLOR_HEX,
    BAND_COLOR_LABELS,
    DIGIT_BAND_COLORS,
    MULTIPLIER_BAND_COLORS,
    ResistorBandColor,
    TOLERANCE_OPTIONS,
} from './resistorColorCode'

export type ResistorBandRole = 'digit' | 'multiplier' | 'tolerance'

interface BandOption {
    color: ResistorBandColor
    label: string
}

function multiplierSuffix(exponent: number): string {
    if (exponent === -2) return '×0.01'
    if (exponent === -1) return '×0.1'
    const named: Record<number, string> = {
        0: '1',
        1: '10',
        2: '100',
        3: '1k',
        4: '10k',
        5: '100k',
        6: '1M',
        7: '10M',
        8: '100M',
        9: '1G',
    }
    return `×${named[exponent] ?? 10 ** exponent}`
}

function optionsForRole(role: ResistorBandRole): BandOption[] {
    if (role === 'digit') {
        return DIGIT_BAND_COLORS.map((color, digit) => ({ color, label: `${BAND_COLOR_LABELS[color]} (${digit})` }))
    }
    if (role === 'multiplier') {
        return MULTIPLIER_BAND_COLORS.map((color, index) => ({
            color,
            label: `${BAND_COLOR_LABELS[color]} (${multiplierSuffix(index - 2)})`,
        }))
    }
    return TOLERANCE_OPTIONS.map(({ color, percent }) => ({
        color,
        label: `${BAND_COLOR_LABELS[color]} (±${percent}%)`,
    }))
}

const Swatch: React.FC<{ color: ResistorBandColor }> = ({ color }) => (
    <Box
        component="span"
        sx={{
            width: 14,
            height: 14,
            borderRadius: 0.5,
            border: '1px solid',
            borderColor: 'divider',
            bgcolor: BAND_COLOR_HEX[color],
            flexShrink: 0,
        }}
    />
)

interface ResistorBandSelectProps {
    role: ResistorBandRole
    label: string
    value: ResistorBandColor
    onChange: (color: ResistorBandColor) => void
}

const ResistorBandSelect: React.FC<ResistorBandSelectProps> = ({ role, label, value, onChange }) => {
    const options = optionsForRole(role)

    return (
        <Stack spacing={0.5} sx={{ minWidth: 150 }}>
            <Typography variant="caption" color="text.secondary">
                {label}
            </Typography>
            <Select
                size="small"
                value={value}
                onChange={(event: SelectChangeEvent) => onChange(event.target.value as ResistorBandColor)}
                renderValue={(selected) => {
                    const option = options.find((candidate) => candidate.color === selected)
                    return (
                        <Stack direction="row" alignItems="center" spacing={1}>
                            <Swatch color={selected as ResistorBandColor} />
                            <Typography variant="body2">{option?.label ?? selected}</Typography>
                        </Stack>
                    )
                }}
            >
                {options.map((option) => (
                    <MenuItem key={option.color} value={option.color}>
                        <Stack direction="row" alignItems="center" spacing={1}>
                            <Swatch color={option.color} />
                            <Typography variant="body2">{option.label}</Typography>
                        </Stack>
                    </MenuItem>
                ))}
            </Select>
        </Stack>
    )
}

export default ResistorBandSelect
