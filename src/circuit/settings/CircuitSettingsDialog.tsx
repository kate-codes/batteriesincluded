import React from 'react'
import {
    Dialog,
    DialogContent,
    DialogTitle,
    IconButton,
    Stack,
    ToggleButton,
    ToggleButtonGroup,
    Typography,
} from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'
import ViewSidebarIcon from '@mui/icons-material/ViewSidebar'
import { PALETTE_ANCHOR_ROTATE_DEG } from '../constants'
import { useCircuitSettings } from './CircuitSettingsContext'
import { PaletteAnchor } from './circuitSettingsTypes'

// One icon, mirrored + rotated per side (rotation degrees shared with the toolbar's
// palette-toggle button via PALETTE_ANCHOR_ROTATE_DEG). ViewSidebarIcon's own artwork
// actually draws its narrow "panel" indicator on the right, so it's mirrored first
// (scaleX(-1), putting the indicator on the left) and then rotated clockwise to sweep
// it to the left/top/right/bottom edge respectively.
const ANCHOR_OPTIONS: { value: PaletteAnchor; label: string }[] = [
    { value: 'left', label: 'Left' },
    { value: 'top', label: 'Top' },
    { value: 'right', label: 'Right' },
    { value: 'bottom', label: 'Bottom' },
]

interface CircuitSettingsDialogProps {
    onClose: () => void
}

const CircuitSettingsDialog: React.FC<CircuitSettingsDialogProps> = ({ onClose }) => {
    const { settings, setPaletteAnchor } = useCircuitSettings()

    return (
        <Dialog open onClose={onClose} maxWidth="xs" fullWidth>
            <DialogTitle sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                Settings
                <IconButton aria-label="Close settings" onClick={onClose} size="small">
                    <CloseIcon />
                </IconButton>
            </DialogTitle>
            <DialogContent>
                <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                    Component palette position
                </Typography>
                <ToggleButtonGroup
                    value={settings.paletteAnchor}
                    exclusive
                    onChange={(_event, value: PaletteAnchor | null) => {
                        if (value) setPaletteAnchor(value)
                    }}
                    aria-label="Component palette anchor"
                    fullWidth
                    sx={{ mb: 1 }}
                >
                    {ANCHOR_OPTIONS.map((option) => (
                        <ToggleButton key={option.value} value={option.value} aria-label={option.label}>
                            <Stack alignItems="center" spacing={0.5}>
                                <ViewSidebarIcon
                                    sx={{ transform: `rotate(${PALETTE_ANCHOR_ROTATE_DEG[option.value]}deg) scaleX(-1)` }}
                                />
                                <Typography variant="caption">{option.label}</Typography>
                            </Stack>
                        </ToggleButton>
                    ))}
                </ToggleButtonGroup>
            </DialogContent>
        </Dialog>
    )
}

export default CircuitSettingsDialog
