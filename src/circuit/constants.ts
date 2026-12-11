import { PaletteAnchor } from './settings/circuitSettingsTypes'

/** MUI's Drawer always fixed-positions its Paper at the viewport edge (even for
 *  variant="permanent") rather than participating in normal flex flow — these
 *  constants are shared between CircuitGamePage (which offsets the toolbar + the
 *  canvas's margin to make room) and ComponentPalette (which offsets its own
 *  Paper so it starts below the toolbar) so the two stay in agreement. */
export const CIRCUIT_TOOLBAR_HEIGHT = 48
export const PALETTE_SIDE_THICKNESS = 280
export const PALETTE_CROSS_THICKNESS = 220

/** `ViewSidebarIcon`, mirrored (scaleX(-1)) then rotated by this many degrees clockwise,
 *  reads as "panel docked on this side" — shared by the settings dialog's anchor picker
 *  and the toolbar's palette-toggle button so both always agree on which rotation means
 *  which side. See CircuitSettingsDialog.tsx for why the mirror is needed. */
export const PALETTE_ANCHOR_ROTATE_DEG: Record<PaletteAnchor, number> = {
    left: 0,
    top: 90,
    right: 180,
    bottom: 270,
}
