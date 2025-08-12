import { createTheme } from '@mui/material/styles';

export const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#667eea',
    },
    secondary: {
      main: '#764ba2',
    },
    background: {
      default: '#0a0a0a',
      paper: '#1a1a1a',
    },
    text: {
      primary: '#ffffff',
      secondary: '#888888',
    },
    divider: '#333333',
  },
  typography: {
    fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Oxygen", "Ubuntu", "Cantarell", "Fira Sans", "Droid Sans", "Helvetica Neue", sans-serif',
    h1: {
      fontSize: '48px',
      fontWeight: 700,
      letterSpacing: '-0.02em',
      lineHeight: 1.2,
      fontFamily: '"Inter", sans-serif',
    },
    h2: {
      fontSize: '32px',
      fontWeight: 600,
      fontFamily: '"Inter", sans-serif',
    },
    h3: {
      fontSize: '24px',
      fontWeight: 600,
      fontFamily: '"Inter", sans-serif',
    },
    h4: {
      fontSize: '20px',
      fontWeight: 600,
      fontFamily: '"Inter", sans-serif',
    },
    h5: {
      fontSize: '18px',
      fontWeight: 600,
      fontFamily: '"Inter", sans-serif',
    },
    h6: {
      fontSize: '16px',
      fontWeight: 600,
      fontFamily: '"Inter", sans-serif',
    },
    body1: {
      fontSize: '16px',
      lineHeight: 1.6,
      fontFamily: '"Inter", sans-serif',
      fontWeight: 500,
    },
    body2: {
      fontSize: '14px',
      lineHeight: 1.5,
      fontFamily: '"Inter", sans-serif',
      fontWeight: 500,
    },
    button: {
      textTransform: 'none',
      fontWeight: 600,
      fontFamily: '"Inter", sans-serif',
    },
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '8px',
          textTransform: 'none',
          fontWeight: 600,
          fontFamily: '"Inter", sans-serif',
        },
        outlined: {
          borderWidth: '1px',
          '&:hover': {
            borderWidth: '1px',
          },
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          borderRadius: '8px',
          '&:hover': {
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
          },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: '16px',
            backgroundColor: '#1a1a1a',
            fontFamily: '"Inter", sans-serif',
            '&:hover .MuiOutlinedInput-notchedOutline': {
              borderColor: '#444',
            },
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
              borderColor: '#667eea',
              borderWidth: '1px',
            },
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundColor: '#1a1a1a',
          borderRight: '1px solid #333',
        },
      },
    },
    MuiTypography: {
      styleOverrides: {
        root: {
          fontFamily: '"Inter", sans-serif',
        },
      },
    },
  },
});