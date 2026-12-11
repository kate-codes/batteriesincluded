import React, { useRef, useState } from 'react'
import { Box, IconButton, Stack, Typography } from '@mui/material'
import AddIcon from '@mui/icons-material/Add'
import EditIcon from '@mui/icons-material/Edit'
import RemoveIcon from '@mui/icons-material/Remove'
import { getPaletteComponent } from '../palette/paletteData'
import { CIRCUIT_COMPONENT_DRAG_MIME } from '../palette/paletteTypes'
import ResistorEditDialog from '../resistor/ResistorEditDialog'
import { DEFAULT_RESISTOR_VALUE, ResistorBandColor, valueToBandColors } from '../resistor/resistorColorCode'

const MIN_ZOOM = 0.5
const MAX_ZOOM = 2
const ZOOM_STEP = 0.1

function clamp(value: number, min: number, max: number): number {
    // Rounded to avoid classic floating-point drift (0.1 + 0.1 + 0.1 !== 0.3) from
    // accumulating into odd-looking values after repeated zoom clicks.
    return Math.round(Math.min(Math.max(value, min), max) * 100) / 100
}

interface PlacedComponent {
    id: string
    defId: string
    x: number
    y: number
    /** Only set for `defId === 'resistor'` instances — the real, per-instance color
     *  bands this one resistor shows, editable independently of every other resistor. */
    resistorBandColors?: ResistorBandColor[]
}

const SYMBOL_SIZE = 40

/** Stub drop target standing in for the real circuit canvas. Dropped items are mostly
 *  rendered purely to prove the palette's drag-and-drop works end to end (no ports,
 *  wires, or schema) — resistors are the one exception, carrying real editable
 *  color-band data since that's the first bit of actual per-instance circuit logic. */
const CircuitCanvasPlaceholder: React.FC = () => {
    const containerRef = useRef<HTMLDivElement>(null)
    const [placedComponents, setPlacedComponents] = useState<PlacedComponent[]>([])
    const [editingId, setEditingId] = useState<string | null>(null)
    const [zoom, setZoom] = useState(1)

    const editingComponent = placedComponents.find((placed) => placed.id === editingId)

    return (
        <Box
            ref={containerRef}
            onDragOver={(event) => {
                if (!event.dataTransfer.types.includes(CIRCUIT_COMPONENT_DRAG_MIME)) return
                event.preventDefault()
                event.dataTransfer.dropEffect = 'copy'
            }}
            onDrop={(event) => {
                const defId = event.dataTransfer.getData(CIRCUIT_COMPONENT_DRAG_MIME)
                const definition = getPaletteComponent(defId)
                const rect = containerRef.current?.getBoundingClientRect()
                if (!definition || !rect) return
                event.preventDefault()
                setPlacedComponents((previous) => [
                    ...previous,
                    {
                        id: `${defId}-${Date.now()}-${previous.length}`,
                        defId,
                        // Positions are stored in canvas/world space (zoom-independent) — the
                        // content wrapper below applies `scale(zoom)` from its top-left, so a
                        // screen-space drop point has to be divided by the current zoom to land
                        // under the cursor regardless of how zoomed in/out the canvas is.
                        x: (event.clientX - rect.left) / zoom - SYMBOL_SIZE / 2,
                        y: (event.clientY - rect.top) / zoom - SYMBOL_SIZE / 2,
                        resistorBandColors: defId === 'resistor' ? valueToBandColors(DEFAULT_RESISTOR_VALUE, 4) : undefined,
                    },
                ])
            }}
            sx={{
                position: 'relative',
                flex: 1,
                height: '100%',
                m: 2,
                border: '2px dashed',
                borderColor: 'divider',
                borderRadius: 2,
                overflow: 'hidden',
            }}
        >
            <Box sx={{ position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: '0 0' }}>
                {placedComponents.length === 0 && (
                    <Box
                        sx={{
                            position: 'absolute',
                            inset: 0,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}
                    >
                        <Typography color="text.secondary">Circuit canvas — coming soon</Typography>
                    </Box>
                )}
                {placedComponents.map((placed) => {
                    const definition = getPaletteComponent(placed.defId)
                    if (!definition) return null
                    const isEditable = placed.resistorBandColors !== undefined

                    return (
                        <Box
                            key={placed.id}
                            sx={{
                                position: 'absolute',
                                left: placed.x,
                                top: placed.y,
                                color: 'primary.main',
                                pointerEvents: isEditable ? 'auto' : 'none',
                                '&:hover .component-edit-button': { opacity: 1 },
                            }}
                        >
                            <definition.Symbol size={SYMBOL_SIZE} bandColors={placed.resistorBandColors} />
                            {isEditable && (
                                <IconButton
                                    aria-label={`Edit ${definition.label}`}
                                    size="small"
                                    className="component-edit-button"
                                    onClick={(event) => {
                                        event.stopPropagation()
                                        setEditingId(placed.id)
                                    }}
                                    sx={{
                                        position: 'absolute',
                                        top: -8,
                                        right: -8,
                                        opacity: 0,
                                        transition: 'opacity 0.15s',
                                        bgcolor: 'background.paper',
                                        border: '1px solid',
                                        borderColor: 'divider',
                                        '&:hover': { bgcolor: 'action.hover' },
                                    }}
                                >
                                    <EditIcon fontSize="inherit" />
                                </IconButton>
                            )}
                        </Box>
                    )
                })}
            </Box>

            <Stack spacing={0.5} sx={{ position: 'absolute', top: 8, right: 8 }}>
                <IconButton
                    aria-label="Zoom in"
                    size="small"
                    disabled={zoom >= MAX_ZOOM}
                    onClick={() => setZoom((previous) => clamp(previous + ZOOM_STEP, MIN_ZOOM, MAX_ZOOM))}
                    sx={{
                        bgcolor: 'background.paper',
                        border: '1px solid',
                        borderColor: 'divider',
                        '&:hover': { bgcolor: 'action.hover' },
                    }}
                >
                    <AddIcon fontSize="small" />
                </IconButton>
                <IconButton
                    aria-label="Zoom out"
                    size="small"
                    disabled={zoom <= MIN_ZOOM}
                    onClick={() => setZoom((previous) => clamp(previous - ZOOM_STEP, MIN_ZOOM, MAX_ZOOM))}
                    sx={{
                        bgcolor: 'background.paper',
                        border: '1px solid',
                        borderColor: 'divider',
                        '&:hover': { bgcolor: 'action.hover' },
                    }}
                >
                    <RemoveIcon fontSize="small" />
                </IconButton>
            </Stack>

            {editingComponent?.resistorBandColors && (
                <ResistorEditDialog
                    initialBandColors={editingComponent.resistorBandColors}
                    onClose={() => setEditingId(null)}
                    onConfirm={(nextBandColors) => {
                        setPlacedComponents((previous) =>
                            previous.map((item) =>
                                item.id === editingComponent.id ? { ...item, resistorBandColors: nextBandColors } : item,
                            ),
                        )
                    }}
                />
            )}
        </Box>
    )
}

export default CircuitCanvasPlaceholder
