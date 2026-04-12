import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#0F172A', // slate-900 (primary actions/text)
      light: '#334155',
      dark: '#020617',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#ff6f00', // Orange accent
      light: '#ffa040',
      dark: '#e65c00', // hover target from user
      contrastText: '#ffffff',
    },
    background: {
      default: '#F8FAFC', // slate-50
      paper: '#FFFFFF',   // flat white cards
      subtle: '#F1F5F9',  // slate-100
    },
    text: {
      primary: '#0F172A', // slate-900
      secondary: '#64748B', // slate-500
    },
    divider: '#E2E8F0', // slate-200
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontWeight: 800,
      fontSize: '3.5rem',
      letterSpacing: '-0.02em',
      lineHeight: 1.2,
      color: '#0F172A',
      '@media (max-width:600px)': {
        fontSize: '2.5rem',
      },
    },
    h2: {
      fontWeight: 800,
      fontSize: '2.75rem',
      letterSpacing: '-0.02em',
      lineHeight: 1.3,
      color: '#0F172A',
      '@media (max-width:600px)': {
        fontSize: '2rem',
      },
    },
    h3: {
      fontWeight: 700,
      fontSize: '2rem',
      letterSpacing: '-0.01em',
      color: '#0F172A',
      '@media (max-width:600px)': {
        fontSize: '1.75rem',
      },
    },
    h4: {
      fontWeight: 700,
      fontSize: '1.5rem',
      color: '#0F172A',
    },
    h5: {
      fontWeight: 600,
      fontSize: '1.25rem',
      letterSpacing: '0.01em',
      color: '#0F172A',
    },
    h6: {
      fontWeight: 600,
      fontSize: '1rem',
      letterSpacing: '0.02em',
      textTransform: 'uppercase',
      color: '#334155',
    },
    subtitle1: {
      fontSize: '1.125rem',
      lineHeight: 1.6,
      color: '#475569',
      fontWeight: 500,
    },
    body1: {
      fontSize: '1rem',
      lineHeight: 1.7,
      color: '#64748B', // slate-500 highly readable
      fontWeight: 500,
    },
    button: {
      fontWeight: 600,
      textTransform: 'none',
      letterSpacing: '0.01em',
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: '#F8FAFC',
          scrollbarWidth: 'thin',
          '&::-webkit-scrollbar': {
            width: '8px',
          },
          '&::-webkit-scrollbar-track': {
            backgroundColor: '#F8FAFC',
          },
          '&::-webkit-scrollbar-thumb': {
            backgroundColor: '#CBD5E1',
            borderRadius: '4px',
            '&:hover': {
                backgroundColor: '#94A3B8',
            }
          },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '12px', // rounded-xl look
          padding: '10px 24px',
          transition: 'all 0.3s ease',
        },
        containedSecondary: {
          backgroundColor: '#ff6f00',
          color: '#ffffff',
          boxShadow: '0 4px 6px -1px rgba(255, 111, 0, 0.2), 0 2px 4px -1px rgba(255, 111, 0, 0.1)',
          '&:hover': {
            backgroundColor: '#e65c00',
            transform: 'translateY(-2px)',
            boxShadow: '0 10px 15px -3px rgba(255, 111, 0, 0.3), 0 4px 6px -2px rgba(255, 111, 0, 0.1)',
          }
        },
        outlined: {
          borderWidth: '2px',
          borderColor: '#E2E8F0',
          color: '#0F172A',
          '&:hover': {
            borderWidth: '2px',
            borderColor: '#CBD5E1',
            backgroundColor: '#F8FAFC',
            transform: 'translateY(-2px)',
          }
        }
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          backgroundColor: '#FFFFFF',
        },
        elevation1: {
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)',
        }
      },
    },
    MuiContainer: {
      styleOverrides: {
        root: {
          paddingLeft: '24px',
          paddingRight: '24px',
          '@media (min-width: 600px)': {
            paddingLeft: '32px',
            paddingRight: '32px',
          }
        }
      }
    }
  },
});

export default theme;
