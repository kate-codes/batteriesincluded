import React, { useState } from 'react'
import { Box, IconButton, Tooltip } from '@mui/material'
import SettingsIcon from '@mui/icons-material/Settings'
import ViewSidebarIcon from '@mui/icons-material/ViewSidebar'
import CircuitCanvasPlaceholder from './canvas/CircuitCanvasPlaceholder'
import {
    CIRCUIT_TOOLBAR_HEIGHT,
    PALETTE_ANCHOR_ROTATE_DEG,
    PALETTE_CROSS_THICKNESS,
    PALETTE_SIDE_THICKNESS,
} from './constants'
import ComponentPalette from './palette/ComponentPalette'
import { CircuitSettingsProvider, useCircuitSettings } from './settings/CircuitSettingsContext'
import CircuitSettingsDialog from './settings/CircuitSettingsDialog'

const CircuitGamePageInner: React.FC = () => {
    const { settings } = useCircuitSettings()
    const [paletteOpen, setPaletteOpen] = useState(true)
    const [settingsOpen, setSettingsOpen] = useState(false)

    const anchor = settings.paletteAnchor
    const isSideDrawer = anchor === 'left' || anchor === 'right'
    const drawerThickness = isSideDrawer ? PALETTE_SIDE_THICKNESS : PALETTE_CROSS_THICKNESS

    // The palette Drawer is always fixed to the viewport edge rather than taking up
    // flex layout space (true even for variant="permanent"), so the canvas has to make
    // room for it manually via margin on the side it's anchored to — the same trick
    // MUI's own "persistent drawer" docs use for their main content area.
    const canvasMargin = paletteOpen
        ? {
              marginLeft: anchor === 'left' ? `${drawerThickness}px` : 0,
              marginRight: anchor === 'right' ? `${drawerThickness}px` : 0,
              marginTop: anchor === 'top' ? `${drawerThickness}px` : 0,
              marginBottom: anchor === 'bottom' ? `${drawerThickness}px` : 0,
          }
        : {}

    return (
        <Box sx={{ width: '100%', height: '100%' }}>
            <Box
                sx={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: CIRCUIT_TOOLBAR_HEIGHT,
                    zIndex: (theme) => theme.zIndex.drawer + 1,
                    bgcolor: 'background.paper',
                    borderBottom: '1px solid',
                    borderColor: 'divider',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                    px: 1,
                }}
            >
                <Tooltip title={paletteOpen ? 'Hide component palette' : 'Show component palette'}>
                    <IconButton
                        aria-label="Toggle component palette"
                        onClick={() => setPaletteOpen((previous) => !previous)}
                    >
                        <ViewSidebarIcon sx={{ transform: `rotate(${PALETTE_ANCHOR_ROTATE_DEG[anchor]}deg) scaleX(-1)` }} />
                    </IconButton>
                </Tooltip>
                <Tooltip title="Settings">
                    <IconButton aria-label="Open settings" onClick={() => setSettingsOpen(true)}>
                        <SettingsIcon />
                    </IconButton>
                </Tooltip>
            </Box>

            <Box sx={{ mt: `${CIRCUIT_TOOLBAR_HEIGHT}px`, height: `calc(100% - ${CIRCUIT_TOOLBAR_HEIGHT}px)` }}>
                {paletteOpen && <ComponentPalette open />}
                <Box sx={{ height: '100%', ...canvasMargin }}>
                    <CircuitCanvasPlaceholder />
                </Box>
            </Box>

            {settingsOpen && <CircuitSettingsDialog onClose={() => setSettingsOpen(false)} />}
        </Box>
    )
}

const CircuitGamePage: React.FC = () => (
    <CircuitSettingsProvider>
        <CircuitGamePageInner />
    </CircuitSettingsProvider>
)

export default CircuitGamePage
