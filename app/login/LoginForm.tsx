"use client";

import { useActionState, useState } from "react";
import { Alert, Box, Button, IconButton, InputAdornment, Stack, TextField } from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { login } from "@/lib/actions/auth";
import { initialActionState } from "@/lib/actions/types";

export default function LoginForm() {
  const [state, formAction, isPending] = useActionState(login, initialActionState);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <Box component="form" action={formAction} noValidate>
      <Stack spacing={2}>
        {state.message && !state.success && <Alert severity="error">{state.message}</Alert>}

        <TextField
          name="email"
          label="Email"
          type="email"
          placeholder="you@company.com"
          autoComplete="email"
          required
          fullWidth
          autoFocus
          error={Boolean(state.fieldErrors?.email)}
          helperText={state.fieldErrors?.email?.[0]}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <EmailOutlinedIcon fontSize="small" color="action" />
                </InputAdornment>
              ),
            },
          }}
        />

        <TextField
          name="password"
          label="Password"
          type={showPassword ? "text" : "password"}
          placeholder="Enter your password"
          autoComplete="current-password"
          required
          fullWidth
          error={Boolean(state.fieldErrors?.password)}
          helperText={state.fieldErrors?.password?.[0]}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <LockOutlinedIcon fontSize="small" color="action" />
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    onClick={() => setShowPassword((v) => !v)}
                    edge="end"
                    size="small"
                  >
                    {showPassword ? <VisibilityOffIcon fontSize="small" /> : <VisibilityIcon fontSize="small" />}
                  </IconButton>
                </InputAdornment>
              ),
            },
          }}
        />

        <Button type="submit" variant="contained" size="large" disabled={isPending} endIcon={<ArrowForwardIcon />}>
          {isPending ? "Signing in..." : "Sign in"}
        </Button>
      </Stack>
    </Box>
  );
}
