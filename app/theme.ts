import { createTheme } from "@mui/material/styles";
import { inter } from "./fonts";

// Colors are not invented - primary and the neutral/hairline tones are the
// same validated hues the dataviz skill already applied to the report
// charts this session, so the charts and the rest of the UI finally agree
// instead of using two unrelated blues. See the design plan for the full
// reasoning per color.
const NAVY = "#122A4A";
const PRIMARY = "#2a78d6";
const TEAL = "#1baf7a";
const AMBER = "#fab219";
const CRITICAL = "#d03b3b";
const HAIRLINE = "#e1e0d9";
const PAGE_BACKGROUND = "#f9f9f7";
const CARD_BACKGROUND = "#fcfcfb";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: PRIMARY,
      dark: NAVY,
    },
    success: { main: TEAL },
    warning: { main: AMBER },
    error: { main: CRITICAL },
    background: {
      default: PAGE_BACKGROUND,
      paper: CARD_BACKGROUND,
    },
    divider: HAIRLINE,
  },
  shape: { borderRadius: 8 },
  typography: {
    fontFamily: inter.style.fontFamily,
    h3: { fontWeight: 700 },
    h4: { fontWeight: 700 },
    h5: { fontWeight: 600 },
    h6: { fontWeight: 600 },
    button: { fontWeight: 600, textTransform: "none" },
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          border: `1px solid ${HAIRLINE}`,
          boxShadow: "0 1px 2px rgba(11,11,11,0.04), 0 1px 8px rgba(11,11,11,0.04)",
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        outlined: {
          borderRadius: 12,
          borderColor: HAIRLINE,
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { fontWeight: 600 },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 8 },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: NAVY,
          boxShadow: "none",
          borderBottom: `1px solid ${NAVY}`,
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        head: { fontWeight: 600, color: "#52514e" },
      },
    },
  },
});

export default theme;
