// README: Project Structure
//
// src/
// ├── gms/                 - Original GMS (Game Mechanic System) node-graph editor,
// │                          forked from selina-scada. Reference only — not actively
// │                          developed, kept intact for its React Flow patterns.
// │   ├── canvas/            React Flow canvas, node/edge/port components
// │   ├── dialogs/           Unit creation/editing dialogs
// │   ├── schema/             Data model (types.ts, defaults.ts, validate.ts)
// │   ├── simulation/        Tick-based resource-flow simulation engine
// │   └── state/              Reducer + context for the GMS schema
// ├── circuit/              - The circuit-building game. Active development happens here.
// │   ├── palette/            Draggable component palette (MUI Drawer) + inline-SVG
// │   │                       schematic symbols (Battery, Resistor, Switch, Bulb...)
// │   ├── settings/           Palette anchor-side setting, persisted to localStorage
// │   ├── canvas/              Canvas drop target for placed components
// │   ├── resistor/            Electronic color-code math + resistor edit UI — the
// │   │                       first real per-instance circuit logic; the pattern to
// │   │                       follow for other components' editable properties
// │   ├── constants.ts        Shared layout constants (toolbar height, drawer sizes)
// │   └── CircuitGamePage.tsx Top-level page wiring palette + canvas + settings together
// ├── theme/               - Material UI theme configuration (theme.ts)
// ├── styles/              - Global CSS
// ├── test/                - Vitest setup (jsdom + Testing Library)
// ├── App.tsx              - Main App component (renders circuit/CircuitGamePage)
// └── index.tsx            - React entry point
//
// Configuration:
// ├── tsconfig.json        - TypeScript configuration
// ├── vite.config.ts       - Vite build configuration (note: `base` must match the
// │                          GitHub Pages repo path — see README.md)
// ├── vitest.config.ts     - Test runner configuration
// └── package.json         - Dependencies and scripts
//
// Key Patterns:
// - Components use React.FC<Props> for type safety
// - Domain state lives in a reducer + React context per feature (GmsContext,
//   CircuitSettingsContext), not one global store
// - Each new per-instance circuit property (so far: resistor color bands) gets its
//   own small module — math/types in one file, a role-constrained editor dialog,
//   and a hover-reveal edit affordance on the placed component
// - Tests live next to the code they cover (*.test.ts/*.test.tsx), run with Vitest
