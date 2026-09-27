import type { ReactNode } from "react";
import { AppBar, Box, Button, Toolbar, Typography } from "@mui/material";
import { getCurrentUser } from "@/lib/auth/currentUser";
import { logout } from "@/lib/actions/auth";

export default async function AppLayout({ children }: { children: ReactNode }) {
  const user = await getCurrentUser();

  return (
    <>
      <AppBar position="static">
        <Toolbar sx={{ gap: 1 }}>
          <Typography variant="h6" component="span" sx={{ flexGrow: 1 }}>
            Effort Tracker
          </Typography>
          <Button color="inherit" href="/">
            Dashboard
          </Button>
          <Button color="inherit" href="/timesheet">
            Timesheet
          </Button>
          <Button color="inherit" href="/team">
            Team
          </Button>
          <Button color="inherit" href="/reports">
            Reports
          </Button>
          {user?.role === "ADMIN" && (
            <Button color="inherit" href="/admin">
              Admin
            </Button>
          )}
          <Typography variant="body2" sx={{ mx: 1, opacity: 0.85 }}>
            {user?.email}
          </Typography>
          <form action={logout}>
            <Button color="inherit" type="submit">
              Sign out
            </Button>
          </form>
        </Toolbar>
      </AppBar>
      <Box component="main" sx={{ p: 3, maxWidth: 1200, mx: "auto" }}>
        {children}
      </Box>
    </>
  );
}
