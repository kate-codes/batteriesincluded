import React, { useState } from 'react'
import {
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    IconButton,
    MenuItem,
    Select,
    SelectChangeEvent,
    Stack,
    TextField,
    ToggleButton,
    ToggleButtonGroup,
    Typography,
} from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'
import ResistorSymbol from '../palette/symbols/ResistorSymbol'
import ResistorBandSelect from './ResistorBandSelect'
import {
    bandColorsToValue,
    formatResistorValue,
    ResistorBandColor,
    splitMagnitude,
    valueToBandColors,
} from './resistorColorCode'

type MagnitudeUnit = 'Ω' | 'kΩ' | 'MΩ' | 'GΩ'

const MAGNITUDE_UNITS: MagnitudeUnit[] = ['Ω', 'kΩ', 'MΩ', 'GΩ']
const UNIT_MULTIPLIER: Record<MagnitudeUnit, number> = { Ω: 1, kΩ: 1e3, MΩ: 1e6, GΩ: 1e9 }

interface ResistorEditDialogProps {
    initialBandColors: ResistorBandColor[]
    onClose: () => void
    onConfirm: (bandColors: ResistorBandColor[]) => void
}

const ResistorEditDialog: React.FC<ResistorEditDialogProps> = ({ initialBandColors, onClose, onConfirm }) => {
    const [bandColors, setBandColors] = useState<ResistorBandColor[]>(initialBandColors)
    const [magnitudeText, setMagnitudeText] = useState(() => String(splitMagnitude(bandColorsToValue(initialBandColors).ohms).displayValue))
    const [magnitudeUnit, setMagnitudeUnit] = useState<MagnitudeUnit>(
        () => splitMagnitude(bandColorsToValue(initialBandColors).ohms).unit,
    )

    const value = bandColorsToValue(bandColors)
    const significantDigitCount = bandColors.length - 2

    function refreshMagnitudeFromOhms(ohms: number) {
        const magnitude = splitMagnitude(ohms)
        setMagnitudeText(String(magnitude.displayValue))
        setMagnitudeUnit(magnitude.unit)
    }

    function applyMagnitude(displayValue: number, unit: MagnitudeUnit) {
        if (!Number.isFinite(displayValue) || displayValue <= 0) return
        const ohms = displayValue * UNIT_MULTIPLIER[unit]
        const next = valueToBandColors({ ohms, tolerancePercent: value.tolerancePercent }, bandColors.length as 4 | 5)
        setBandColors(next)
    }

    function handleBandColorChange(index: number, color: ResistorBandColor) {
        const next = bandColors.slice()
        next[index] = color
        setBandColors(next)
        refreshMagnitudeFromOhms(bandColorsToValue(next).ohms)
    }

    function handleBandCountChange(nextCount: 4 | 5) {
        if (nextCount === bandColors.length) return
        const next = valueToBandColors(value, nextCount)
        setBandColors(next)
        refreshMagnitudeFromOhms(bandColorsToValue(next).ohms)
    }

    return (
        <Dialog open onClose={onClose} maxWidth="sm" fullWidth>
            <DialogTitle sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                Edit Resistor
                <IconButton aria-label="Close" onClick={onClose} size="small">
                    <CloseIcon />
                </IconButton>
            </DialogTitle>
            <DialogContent>
                <Stack spacing={3}>
                    <Stack alignItems="center" spacing={1}>
                        <ResistorSymbol size={72} bandColors={bandColors} />
                        <Typography variant="subtitle1">{formatResistorValue(value)}</Typography>
                    </Stack>

                    <ToggleButtonGroup
                        value={bandColors.length}
                        exclusive
                        onChange={(_event, nextCount: number | null) => {
                            if (nextCount) handleBandCountChange(nextCount as 4 | 5)
                        }}
                        aria-label="Band count"
                        fullWidth
                    >
                        <ToggleButton value={4}>4-Band</ToggleButton>
                        <ToggleButton value={5}>5-Band</ToggleButton>
                    </ToggleButtonGroup>

                    <Stack spacing={1}>
                        <Typography variant="subtitle2">Enter a value</Typography>
                        <Stack direction="row" spacing={1}>
                            <TextField
                                label="Resistance"
                                type="number"
                                size="small"
                                value={magnitudeText}
                                onChange={(event) => {
                                    setMagnitudeText(event.target.value)
                                    applyMagnitude(Number(event.target.value), magnitudeUnit)
                                }}
                                sx={{ width: 140 }}
                            />
                            <Select
                                size="small"
                                value={magnitudeUnit}
                                onChange={(event: SelectChangeEvent) => {
                                    const unit = event.target.value as MagnitudeUnit
                                    setMagnitudeUnit(unit)
                                    applyMagnitude(Number(magnitudeText), unit)
                                }}
                            >
                                {MAGNITUDE_UNITS.map((unit) => (
                                    <MenuItem key={unit} value={unit}>
                                        {unit}
                                    </MenuItem>
                                ))}
                            </Select>
                        </Stack>
                    </Stack>

                    <Stack spacing={1}>
                        <Typography variant="subtitle2">Or set the bands directly</Typography>
                        <Stack direction="row" spacing={1.5} flexWrap="wrap" useFlexGap>
                            {bandColors.slice(0, significantDigitCount).map((color, index) => (
                                <ResistorBandSelect
                                    key={index}
                                    role="digit"
                                    label={`Band ${index + 1}`}
                                    value={color}
                                    onChange={(nextColor) => handleBandColorChange(index, nextColor)}
                                />
                            ))}
                            <ResistorBandSelect
                                role="multiplier"
                                label="Multiplier"
                                value={bandColors[significantDigitCount]}
                                onChange={(nextColor) => handleBandColorChange(significantDigitCount, nextColor)}
                            />
                            <ResistorBandSelect
                                role="tolerance"
                                label="Tolerance"
                                value={bandColors[significantDigitCount + 1]}
                                onChange={(nextColor) => handleBandColorChange(significantDigitCount + 1, nextColor)}
                            />
                        </Stack>
                    </Stack>
                </Stack>
            </DialogContent>
            <DialogActions>
                <Button onClick={onClose}>Cancel</Button>
                <Button
                    variant="contained"
                    onClick={() => {
                        onConfirm(bandColors)
                        onClose()
                    }}
                >
                    Save
                </Button>
            </DialogActions>
        </Dialog>
    )
}

export default ResistorEditDialog
