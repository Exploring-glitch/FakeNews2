import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#7c9cc9',
      light: '#dce9f8',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#f2a7b3',
      light: '#fde7eb',
    },
    success: {
      main: '#7ec8a0',
      light: '#e8f7ef',
    },
    warning: {
      main: '#f2c98a',
      light: '#fff6e3',
    },
    background: {
      default: '#fbf8ff',
      paper: '#ffffff',
    },
    text: {
      primary: '#3f3d56',
      secondary: '#6f6c8f',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h2: {
      fontWeight: 800,
      letterSpacing: '-0.02em',
    },
    h3: {
      fontWeight: 800,
      letterSpacing: '-0.02em',
    },
    h6: {
      fontWeight: 700,
    },
    button: {
      textTransform: 'none',
      fontWeight: 700,
    },
  },
  shape: {
    borderRadius: 16,
  },
});

export default theme;
