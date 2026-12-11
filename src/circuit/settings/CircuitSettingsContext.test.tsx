import React from 'react'
import { act, renderHook } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import { CircuitSettingsProvider, useCircuitSettings } from './CircuitSettingsContext'

const STORAGE_KEY = 'circuit.settings.v1'

function renderSettings() {
    return renderHook(() => useCircuitSettings(), {
        wrapper: ({ children }) => <CircuitSettingsProvider>{children}</CircuitSettingsProvider>,
    })
}

beforeEach(() => {
    localStorage.clear()
})

describe('CircuitSettingsContext', () => {
    it('defaults the palette anchor to left when nothing is stored', () => {
        const { result } = renderSettings()
        expect(result.current.settings.paletteAnchor).toBe('left')
    })

    it('persists a palette anchor change to localStorage and reflects it on next mount', () => {
        const { result } = renderSettings()

        act(() => {
            result.current.setPaletteAnchor('bottom')
        })

        expect(result.current.settings.paletteAnchor).toBe('bottom')
        expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!)).toEqual({ paletteAnchor: 'bottom' })

        const { result: secondMount } = renderSettings()
        expect(secondMount.current.settings.paletteAnchor).toBe('bottom')
    })

    it('falls back to the default when stored JSON is corrupt', () => {
        localStorage.setItem(STORAGE_KEY, '{not valid json')

        const { result } = renderSettings()

        expect(result.current.settings.paletteAnchor).toBe('left')
    })

    it('falls back to the default when the stored anchor value is invalid', () => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ paletteAnchor: 'diagonal' }))

        const { result } = renderSettings()

        expect(result.current.settings.paletteAnchor).toBe('left')
    })
})
