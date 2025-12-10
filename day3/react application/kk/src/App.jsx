import { useState } from 'react'
import { Container, Box, CssBaseline, ThemeProvider, createTheme, Typography } from '@mui/material'
import './App.css'
import Products from './products.jsx'
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag'

const theme = createTheme({
  palette: {
    primary: {
      main: '#FF6B6B',
    },
    secondary: {
      main: '#4ECDC4',
    },
    background: {
      default: '#f8f9fa',
    },
  },
  typography: {
    fontFamily: '"Poppins", "Roboto", "Arial", sans-serif',
    h3: {
      fontWeight: 800,
    },
  },
})

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        sx={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
          minHeight: '100vh',
          py: 4,
          position: 'relative',
          overflow: 'hidden',
          '&::before': {
            content: '""',
            position: 'fixed',
            top: '-50%',
            right: '-10%',
            width: '500px',
            height: '500px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(255, 107, 107, 0.1) 0%, transparent 70%)',
            pointerEvents: 'none',
          },
        }}
      >
        <Box
          sx={{
            textAlign: 'center',
            mb: 6,
            animation: 'fadeInDown 0.8s ease-out',
            '@keyframes fadeInDown': {
              from: {
                opacity: 0,
                transform: 'translateY(-30px)',
              },
              to: {
                opacity: 1,
                transform: 'translateY(0)',
              },
            },
          }}
        >
          <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
            <ShoppingBagIcon
              sx={{
                fontSize: 50,
                color: 'white',
                filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.1))',
              }}
            />
          </Box>
          <Typography
            variant="h2"
            sx={{
              fontWeight: 900,
              color: 'white',
              textShadow: '0 4px 15px rgba(0,0,0,0.2)',
              mb: 1,
              background: 'linear-gradient(to right, #ffffff, #f0f0f0)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            SHOP NOW
          </Typography>
          <Typography
            variant="h6"
            sx={{
              color: 'rgba(255,255,255,0.9)',
              fontWeight: 300,
              letterSpacing: 2,
            }}
          >
            Discover Amazing Products
          </Typography>
        </Box>

        <Container maxWidth="lg">
          <Products />
        </Container>
      </Box>
    </ThemeProvider>
  )
}

export default App
