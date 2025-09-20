import { createMuiTheme } from '@material-ui/core/styles';

// Light palette provided by the user (used for light theme)
const COLORS = {
  base: {
    dark: '#000000',
    light: '#ffffff',
  },
  primary: {
    // Slightly darker light-theme primary shades (more contrast)
    a0: '#985bb7',
    a10: '#9258b2',
    a20: '#8a4ea8',
    a30: '#7f449d',
    a40: '#753892',
    a50: '#6b2e87',
  },
  // Dark theme primary variants (deeper purple tuned for dark surfaces)
  primaryDark: {
    a0: '#6f2a83',
    a10: '#7a2f8c',
    a20: '#843495',
    a30: '#8f3aa0',
    a40: '#9a40ab',
    a50: '#a546b6',
  },
  surface: {
    a0: '#ffffff',
    a10: '#f0f0f0',
    a20: '#e1e1e1',
    a30: '#d3d3d3',
    a40: '#c5c5c5',
    a50: '#b6b6b6',
  },
  surfaceTonal: {
    a0: '#f7f0fa',
    a10: '#e9e3ec',
    a20: '#dbd6de',
    a30: '#cec9d0',
    a40: '#c0bdc2',
    a50: '#b3b0b4',
  },
};

const createAppTheme = (mode = 'light') => {
  const isDark = mode === 'dark';

  const palette = {
    type: isDark ? 'dark' : 'light',
    primary: {
      main: isDark ? COLORS.primaryDark.a0 : COLORS.primary.a0,
      light: isDark ? COLORS.primaryDark.a20 : COLORS.primary.a20,
      dark: isDark ? COLORS.primaryDark.a0 : COLORS.primary.a0,
      contrastText: COLORS.base.light,
    },
    secondary: {
      main: isDark ? COLORS.primaryDark.a30 : COLORS.primary.a30,
      contrastText: COLORS.base.light,
    },
    background: {
      // For light mode use the supplied surface values; for dark mode keep previous dark surfaces
      default: isDark ? '#121212' : COLORS.surface.a0,
      paper: isDark ? '#282828' : COLORS.surface.a10,
    },
    text: {
      primary: isDark ? COLORS.base.light : COLORS.base.dark,
      secondary: isDark ? COLORS.surface.a40 : COLORS.surface.a40,
    },
    // Provide easy access to surface tonal values
    surface: {
      ...COLORS.surface,
      tonal: { ...COLORS.surfaceTonal },
    },
    success: {
      main: '#4caf50',
    },
    error: {
      main: '#f44336',
    },
    action: {
      // Use a dark tonal surface for selected state in dark mode so it isn't bright white
      selected: isDark ? '#322e39' : '#f4f4f4',
    },
  };

  return createMuiTheme({
    palette,
    spacing: 8,
    typography: {
      fontFamily: 'Roboto, Arial, sans-serif',
      h4: { fontWeight: 700 },
      h5: { fontWeight: 600 },
      h6: { fontWeight: 500 },
      subtitle1: { fontWeight: 500 },
      body1: { fontSize: '1rem' },
    },
    overrides: {
      // small AppBar tweak so it sits on the surface color
      MuiAppBar: {
        colorDefault: {
          backgroundColor: palette.background.paper,
          color: palette.text.primary,
        },
      },
    },
  });
};

export default createAppTheme;
