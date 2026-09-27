"use client";

import type { ReactNode } from "react";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import { CssBaseline, ThemeProvider } from "@mui/material";
import theme from "./theme";

// theme is a plain object, but it holds functions (alpha, lighten, darken,
// ...) - those can't cross the Server->Client props boundary. Keeping the
// import and the Provider in the same client module means it never has to:
// layout.tsx (a Server Component) only ever passes `children` in here,
// which is serializable.
export default function ThemeRegistry({ children }: { children: ReactNode }) {
  return (
    <AppRouterCacheProvider options={{ key: "mui" }}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </AppRouterCacheProvider>
  );
}
