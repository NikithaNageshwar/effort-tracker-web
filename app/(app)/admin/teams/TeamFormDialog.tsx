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
import { createTeam, updateTeam } from "@/lib/actions/admin";
import { initialActionState } from "@/lib/actions/types";
import type { PersonResponse, TeamResponse } from "@/lib/api/types";

export default function TeamFormDialog({ people, team }: { people: PersonResponse[]; team?: TeamResponse }) {
  const isEdit = Boolean(team);
  const [open, setOpen] = useState(false);
  const [state, formAction, isPending] = useActionState(isEdit ? updateTeam : createTeam, initialActionState);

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
          Add team
        </Button>
      )}

      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>{isEdit ? `Edit ${team!.name}` : "Add team"}</DialogTitle>
        <form action={formAction}>
          {isEdit && <input type="hidden" name="id" value={team!.id} />}
          <DialogContent>
            <Stack spacing={2} sx={{ mt: 1 }}>
              {state.message && !state.success && <Alert severity="error">{state.message}</Alert>}

              <TextField
                name="name"
                label="Name"
                required
                fullWidth
                defaultValue={team?.name ?? ""}
                error={Boolean(state.fieldErrors?.name)}
                helperText={state.fieldErrors?.name?.[0]}
              />

              <TextField
                name="managerPersonId"
                select
                label="Manager"
                required
                fullWidth
                defaultValue={team?.managerPersonId ?? ""}
                error={Boolean(state.fieldErrors?.managerPersonId)}
                helperText={state.fieldErrors?.managerPersonId?.[0]}
              >
                {people.map((p) => (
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
              {isPending ? "Saving..." : "Save"}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </>
  );
}
