import { Typography } from "@mui/material";
import { getCurrentUser } from "@/lib/auth/currentUser";

export default async function HomePage() {
  const user = await getCurrentUser();

  return (
    <>
      <Typography variant="h4" component="h1" gutterBottom>
        Dashboard
      </Typography>
      <Typography>
        Signed in as {user?.email} ({user?.role})
      </Typography>
    </>
  );
}
