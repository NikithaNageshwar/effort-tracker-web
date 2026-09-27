"use client";

import { useActionState } from "react";
import { Alert, Box, Button, Stack, TextField } from "@mui/material";
import { login } from "@/lib/actions/auth";
import { initialActionState } from "@/lib/actions/types";

export default function LoginForm() {
  const [state, formAction, isPending] = useActionState(login, initialActionState);

  return (
    <Box component="form" action={formAction} noValidate>
      <Stack spacing={2}>
        {state.message && !state.success && <Alert severity="error">{state.message}</Alert>}

        <TextField
          name="email"
          label="Email"
          type="email"
          autoComplete="email"
          required
          fullWidth
          error={Boolean(state.fieldErrors?.email)}
          helperText={state.fieldErrors?.email?.[0]}
        />

        <TextField
          name="password"
          label="Password"
          type="password"
          autoComplete="current-password"
          required
          fullWidth
          error={Boolean(state.fieldErrors?.password)}
          helperText={state.fieldErrors?.password?.[0]}
        />

        <Button type="submit" variant="contained" size="large" disabled={isPending}>
          {isPending ? "Signing in..." : "Sign in"}
        </Button>
      </Stack>
    </Box>
  );
}
