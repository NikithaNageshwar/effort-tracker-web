import { Box, Container, Paper, Typography } from "@mui/material";
import LoginForm from "./LoginForm";

export default function LoginPage() {
  return (
    <Container maxWidth="xs">
      <Box sx={{ minHeight: "100vh", display: "flex", alignItems: "center" }}>
        <Paper elevation={3} sx={{ p: 4, width: "100%" }}>
          <Typography variant="h5" component="h1" sx={{ mb: 3 }}>
            Effort Tracker
          </Typography>
          <LoginForm />
        </Paper>
      </Box>
    </Container>
  );
}
