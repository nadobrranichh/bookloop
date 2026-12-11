import { createTheme } from "@mui/material";

export const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#2F5D50",
      light: "#55827A",
      dark: "#1E3F36",
      contrastText: "#FFFFFF",
    },
    secondary: {
      main: "#B4532A",
      light: "#D07A52",
      dark: "#85391A",
      contrastText: "#FFFFFF",
    },
    background: {
      default: "#FAF6EF",
      paper: "#FFFDF9",
    },
    text: {
      primary: "#2B2622",
      secondary: "#6B6159",
    },
    divider: "#E5DCCF",
    success: { main: "#3E7B46" },
    warning: { main: "#9A6200" },
    error: { main: "#B3362D" },
    info: { main: "#2F6690" },
  },
  typography: {
    h4: { fontWeight: 700 },
    h5: { fontWeight: 500 },
    h6: { fontWeight: 700 },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          height: 56,
          fontSize: 16,
        },
      },
    },
    MuiContainer: {
      styleOverrides: {
        root: {
          display: "flex",
          alignItems: "center",
          height: "100%",
        },
      },
    },
    MuiLink: {
      styleOverrides: {
        root: {
          textDecoration: "none",
        },
      },
    },
  },
});
