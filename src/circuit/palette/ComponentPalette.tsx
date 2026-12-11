import React from 'react'
import { Box, Divider, Drawer, Typography } from '@mui/material'
import { CIRCUIT_TOOLBAR_HEIGHT, PALETTE_CROSS_THICKNESS, PALETTE_SIDE_THICKNESS } from '../constants'
import { useCircuitSettings } from '../settings/CircuitSettingsContext'
import { groupPaletteByCategory, PALETTE_COMPONENTS } from './paletteData'
import { CIRCUIT_COMPONENT_DRAG_MIME, PaletteComponentDefinition } from './paletteTypes'

interface ComponentPaletteProps {
    open: boolean
}

const PaletteCard: React.FC<{ component: PaletteComponentDefinition }> = ({ component }) => (
    <Box
        draggable
        onDragStart={(event) => {
            event.dataTransfer.setData(CIRCUIT_COMPONENT_DRAG_MIME, component.id)
            event.dataTransfer.effectAllowed = 'copy'
        }}
        sx={{
            width: 84,
            height: 84,
            flexShrink: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 0.5,
            border: '1px solid',
            borderColor: 'divider',
            borderRadius: 1.5,
            cursor: 'grab',
            color: 'primary.main',
            bgcolor: 'background.paper',
            userSelect: 'none',
            '&:hover': { borderColor: 'primary.main', bgcolor: 'action.hover' },
            '&:active': { cursor: 'grabbing' },
        }}
    >
        <component.Symbol size={40} />
        <Typography variant="caption" color="text.primary">
            {component.label}
        </Typography>
    </Box>
)

const ComponentPalette: React.FC<ComponentPaletteProps> = ({ open }) => {
    const { settings } = useCircuitSettings()
    const anchor = settings.paletteAnchor
    const isSideDrawer = anchor === 'left' || anchor === 'right'

    return (
        <Drawer
            variant="permanent"
            anchor={anchor}
            open={open}
            PaperProps={{
                sx: {
                    width: isSideDrawer ? PALETTE_SIDE_THICKNESS : '100%',
                    height: isSideDrawer ? `calc(100% - ${CIRCUIT_TOOLBAR_HEIGHT}px)` : PALETTE_CROSS_THICKNESS,
                    // The Paper is always fixed to the viewport edge (even for variant="permanent"),
                    // so for every anchor except 'bottom' it defaults to top:0 — pull it down below
                    // our fixed toolbar instead. 'bottom' already anchors off the viewport's bottom
                    // edge via `top: auto`, which overriding `top` here would break.
                    ...(anchor !== 'bottom' && { top: CIRCUIT_TOOLBAR_HEIGHT }),
                    boxSizing: 'border-box',
                    p: 2,
                    overflow: 'auto',
                },
            }}
        >
            {isSideDrawer ? (
                <>
                    <Typography variant="h6" gutterBottom>
                        Components
                    </Typography>
                    {groupPaletteByCategory().map(({ category, components }, index) => (
                        <React.Fragment key={category}>
                            {index > 0 && <Divider sx={{ my: 1.5 }} />}
                            <Typography
                                variant="caption"
                                color="text.secondary"
                                sx={{ textTransform: 'uppercase', letterSpacing: 0.5 }}
                            >
                                {category}
                            </Typography>
                            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, mt: 1 }}>
                                {components.map((component) => (
                                    <PaletteCard key={component.id} component={component} />
                                ))}
                            </Box>
                        </React.Fragment>
                    ))}
                </>
            ) : (
                // Anchored top/bottom: the drawer is wide but short, so category sub-headers
                // would waste the little height it has — instead every component flows into one
                // grid, left to right, wrapping to a new row only once a row fills up.
                <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2, height: '100%' }}>
                    <Typography variant="subtitle1" sx={{ flexShrink: 0 }}>
                        Components
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', alignContent: 'flex-start', gap: 1.5, height: '100%', overflow: 'auto' }}>
                        {PALETTE_COMPONENTS.map((component) => (
                            <PaletteCard key={component.id} component={component} />
                        ))}
                    </Box>
                </Box>
            )}
        </Drawer>
    )
}

export default ComponentPalette
