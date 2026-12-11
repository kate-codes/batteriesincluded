import { BatterySymbol, BulbSymbol, ResistorSymbol, SwitchSymbol } from './symbols'
import { PaletteComponentDefinition } from './paletteTypes'

export const PALETTE_COMPONENTS: PaletteComponentDefinition[] = [
    { id: 'battery', label: 'Battery', category: 'Power', Symbol: BatterySymbol },
    { id: 'resistor', label: 'Resistor', category: 'Passive', Symbol: ResistorSymbol },
    { id: 'switch', label: 'Switch', category: 'Control', Symbol: SwitchSymbol },
    { id: 'bulb', label: 'Bulb', category: 'Output', Symbol: BulbSymbol },
]

export function getPaletteComponent(id: string): PaletteComponentDefinition | undefined {
    return PALETTE_COMPONENTS.find((component) => component.id === id)
}

export function groupPaletteByCategory(): { category: string; components: PaletteComponentDefinition[] }[] {
    const order: string[] = []
    const groups = new Map<string, PaletteComponentDefinition[]>()
    for (const component of PALETTE_COMPONENTS) {
        if (!groups.has(component.category)) {
            order.push(component.category)
            groups.set(component.category, [])
        }
        groups.get(component.category)!.push(component)
    }
    return order.map((category) => ({ category, components: groups.get(category)! }))
}
