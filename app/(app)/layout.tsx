import type { ReactNode } from "react";
import { Box } from "@mui/material";
import { getCurrentUser } from "@/lib/auth/currentUser";
import NavBar from "@/components/NavBar";

export default async function AppLayout({ children }: { children: ReactNode }) {
  const user = await getCurrentUser();

  return (
    <>
      <NavBar user={user ? { email: user.email, role: user.role } : null} />
      <Box component="main" sx={{ p: { xs: 2, sm: 3 }, maxWidth: 1280, mx: "auto" }}>
        {children}
      </Box>
    </>
  );
}
