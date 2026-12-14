import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#141464',
      light: '#E8EEFF',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#4F75FF',
      light: '#E4ECFF',
      contrastText: '#171717',
    },
    error: {
      main: '#B91C1C',
      light: '#FEE2E2',
      contrastText: '#FFFFFF',
    },
    success: {
      main: '#12883E',
    },
    warning: {
      main: '#EA8C3A',
    },
    background: {
      default: '#F0F5FA',
      paper: '#FFFFFF',
    },
    text: {
      primary: '#0F172A',
      secondary: '#64748B',
    },
    divider: '#E2E8F0',
  },
  shape: {
    borderRadius: 8,
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h5: {
      fontSize: '22px',
      fontWeight: 700,
      lineHeight: '28px',
      letterSpacing: '-0.2px',
    },
    h6: {
      fontSize: '15px',
      fontWeight: 600,
      lineHeight: '22px',
    },
    subtitle1: {
      fontSize: '14px',
      fontWeight: 600,
      lineHeight: '20px',
    },
    body1: {
      fontSize: '14px',
      fontWeight: 400,
      lineHeight: '20px',
      letterSpacing: '0.1px',
    },
    body2: {
      fontSize: '13px',
      fontWeight: 400,
      lineHeight: '18px',
      letterSpacing: '0.1px',
    },
    button: {
      textTransform: 'none',
      fontSize: '13px',
      fontWeight: 500,
      lineHeight: '18px',
      letterSpacing: '0.1px',
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: '#F0F5FA',
          color: '#0F172A',
        },
      },
    },
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          borderRadius: '8px',
          transition: 'all 150ms cubic-bezier(0.4, 0, 0.2, 1)',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: '16px',
          boxShadow: '0 2px 10px rgba(15, 23, 42, 0.05)',
        },
      },
    },
  },
});

export default theme;
