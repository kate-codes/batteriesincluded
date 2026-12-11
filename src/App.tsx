import React from 'react'
import { Box, CssBaseline, ThemeProvider } from '@mui/material'
import CircuitGamePage from './circuit/CircuitGamePage'
import { theme } from './theme/theme'

const App: React.FC = () => {
    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <Box sx={{ width: '100vw', height: '100vh', overflow: 'hidden' }}>
                <CircuitGamePage />
            </Box>
        </ThemeProvider>
    )
}

export default App
