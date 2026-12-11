import React, { createContext, useContext, useEffect, useState } from 'react'
import { CircuitSettings, DEFAULT_CIRCUIT_SETTINGS, PaletteAnchor } from './circuitSettingsTypes'

const STORAGE_KEY = 'circuit.settings.v1'

function isPaletteAnchor(value: unknown): value is PaletteAnchor {
    return value === 'left' || value === 'top' || value === 'right' || value === 'bottom'
}

function loadStoredSettings(): CircuitSettings {
    try {
        const raw = localStorage.getItem(STORAGE_KEY)
        if (!raw) return DEFAULT_CIRCUIT_SETTINGS
        const parsed = JSON.parse(raw)
        if (isPaletteAnchor(parsed?.paletteAnchor)) {
            return { ...DEFAULT_CIRCUIT_SETTINGS, paletteAnchor: parsed.paletteAnchor }
        }
        return DEFAULT_CIRCUIT_SETTINGS
    } catch {
        return DEFAULT_CIRCUIT_SETTINGS
    }
}

interface CircuitSettingsValue {
    settings: CircuitSettings
    setPaletteAnchor: (anchor: PaletteAnchor) => void
}

const CircuitSettingsStoreContext = createContext<CircuitSettingsValue | null>(null)

export const CircuitSettingsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [settings, setSettings] = useState<CircuitSettings>(loadStoredSettings)

    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
        } catch {
            // Storage can be unavailable (private browsing, quota) — settings still work for this session.
        }
    }, [settings])

    const setPaletteAnchor = (anchor: PaletteAnchor) => {
        setSettings((previous) => ({ ...previous, paletteAnchor: anchor }))
    }

    return (
        <CircuitSettingsStoreContext.Provider value={{ settings, setPaletteAnchor }}>
            {children}
        </CircuitSettingsStoreContext.Provider>
    )
}

export function useCircuitSettings(): CircuitSettingsValue {
    const context = useContext(CircuitSettingsStoreContext)
    if (!context) {
        throw new Error('useCircuitSettings must be used within a CircuitSettingsProvider')
    }
    return context
}
