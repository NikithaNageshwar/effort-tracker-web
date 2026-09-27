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
import { addTeamMember, removeTeamMember } from "@/lib/actions/admin";
import { initialActionState } from "@/lib/actions/types";
import type { PersonResponse } from "@/lib/api/types";

export function AddMemberDialog({ teamId, candidates }: { teamId: number; candidates: PersonResponse[] }) {
  const [open, setOpen] = useState(false);
  const [state, formAction, isPending] = useActionState(addTeamMember, initialActionState);

  const [prevSuccess, setPrevSuccess] = useState(state.success);
  if (state.success !== prevSuccess) {
    setPrevSuccess(state.success);
    if (state.success) {
      setOpen(false);
    }
  }

  return (
    <>
      <Button size="small" onClick={() => setOpen(true)} disabled={candidates.length === 0}>
        Add member
      </Button>
      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="xs">
        <DialogTitle>Add a member</DialogTitle>
        <form action={formAction}>
          <input type="hidden" name="teamId" value={teamId} />
          <DialogContent>
            <Stack spacing={2} sx={{ mt: 1 }}>
              {state.message && !state.success && <Alert severity="error">{state.message}</Alert>}
              <TextField
                name="personId"
                select
                label="Person"
                required
                fullWidth
                defaultValue=""
                error={Boolean(state.fieldErrors?.personId)}
                helperText={state.fieldErrors?.personId?.[0]}
              >
                {candidates.map((p) => (
                  <MenuItem key={p.id} value={p.id}>
                    {p.fullName}
                  </MenuItem>
                ))}
              </TextField>
            </Stack>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="submit" variant="contained" disabled={isPending}>
              {isPending ? "Adding..." : "Add"}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </>
  );
}

export function RemoveMemberButton({ teamId, personId, fullName }: { teamId: number; personId: number; fullName: string }) {
  const [state, formAction, isPending] = useActionState(removeTeamMember, initialActionState);

  return (
    <form
      action={formAction}
      onSubmit={(e) => {
        if (!confirm(`Remove ${fullName} from this team?`)) {
          e.preventDefault();
        }
      }}
    >
      <input type="hidden" name="teamId" value={teamId} />
      <input type="hidden" name="personId" value={personId} />
      <Button size="small" color="error" type="submit" disabled={isPending}>
        Remove
      </Button>
      {state.message && !state.success && (
        <Alert severity="error" sx={{ mt: 1 }}>
          {state.message}
        </Alert>
      )}
    </form>
  );
}
