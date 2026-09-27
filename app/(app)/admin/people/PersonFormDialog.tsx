"use client";

import { useActionState, useState } from "react";
import {
  Alert,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  MenuItem,
  Stack,
  TextField,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import { createPerson, updatePerson } from "@/lib/actions/admin";
import { initialActionState } from "@/lib/actions/types";
import type { PersonResponse } from "@/lib/api/types";

export default function PersonFormDialog({ person }: { person?: PersonResponse }) {
  const isEdit = Boolean(person);
  const [open, setOpen] = useState(false);
  const [state, formAction, isPending] = useActionState(isEdit ? updatePerson : createPerson, initialActionState);

  const [prevSuccess, setPrevSuccess] = useState(state.success);
  if (state.success !== prevSuccess) {
    setPrevSuccess(state.success);
    if (state.success) {
      setOpen(false);
    }
  }

  return (
    <>
      {isEdit ? (
        <Button size="small" startIcon={<EditIcon />} onClick={() => setOpen(true)}>
          Edit
        </Button>
      ) : (
        <Button variant="contained" startIcon={<AddIcon />} onClick={() => setOpen(true)}>
          Add person
        </Button>
      )}

      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>{isEdit ? `Edit ${person!.fullName}` : "Add person"}</DialogTitle>
        <form action={formAction}>
          {isEdit && <input type="hidden" name="id" value={person!.id} />}
          <DialogContent>
            <Stack spacing={2} sx={{ mt: 1 }}>
              {state.message && !state.success && <Alert severity="error">{state.message}</Alert>}

              <TextField
                name="fullName"
                label="Full name"
                required
                fullWidth
                defaultValue={person?.fullName ?? ""}
                error={Boolean(state.fieldErrors?.fullName)}
                helperText={state.fieldErrors?.fullName?.[0]}
              />

              {!isEdit && (
                <>
                  <TextField
                    name="email"
                    label="Email"
                    type="email"
                    required
                    fullWidth
                    error={Boolean(state.fieldErrors?.email)}
                    helperText={state.fieldErrors?.email?.[0]}
                  />
                  <TextField
                    name="password"
                    label="Initial password"
                    type="password"
                    required
                    fullWidth
                    helperText={state.fieldErrors?.password?.[0] ?? "At least 8 characters. They can't change this themselves yet."}
                    error={Boolean(state.fieldErrors?.password)}
                  />
                </>
              )}

              <TextField
                name="role"
                select
                label="Role"
                required
                fullWidth
                defaultValue={person?.role ?? "MEMBER"}
                error={Boolean(state.fieldErrors?.role)}
                helperText={state.fieldErrors?.role?.[0]}
              >
                <MenuItem value="MEMBER">Member</MenuItem>
                <MenuItem value="ADMIN">Admin</MenuItem>
              </TextField>

              {isEdit && (
                <TextField
                  name="active"
                  select
                  label="Status"
                  required
                  fullWidth
                  defaultValue={String(person!.active)}
                >
                  <MenuItem value="true">Active</MenuItem>
                  <MenuItem value="false">Inactive</MenuItem>
                </TextField>
              )}
            </Stack>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="submit" variant="contained" disabled={isPending}>
              {isPending ? "Saving..." : "Save"}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </>
  );
}
