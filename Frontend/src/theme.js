import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#7b8fe6',
      light: '#e7ebff',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#ff9ec2',
      light: '#ffe7f1',
    },
    success: {
      main: '#7fd6b5',
      light: '#e8fbf3',
    },
    warning: {
      main: '#ffd28f',
      light: '#fff7e2',
    },
    info: {
      main: '#8fd3ff',
      light: '#eaf8ff',
    },
    background: {
      default: '#fffafc',
      paper: '#ffffff',
    },
    text: {
      primary: '#4a4268',
      secondary: '#7a7394',
    },
  },
  typography: {
    fontFamily: '"Trebuchet MS", "Poppins", "Roboto", "Helvetica", "Arial", sans-serif',
    h2: {
      fontWeight: 900,
      letterSpacing: '-0.02em',
    },
    h3: {
      fontWeight: 800,
      letterSpacing: '-0.01em',
    },
    h4: {
      fontWeight: 800,
    },
    button: {
      textTransform: 'none',
      fontWeight: 700,
    },
  },
  shape: {
    borderRadius: 18,
  },
});

export default theme;
