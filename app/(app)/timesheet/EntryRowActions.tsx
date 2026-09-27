"use client";

import { useActionState, useRef, useState } from "react";
import {
  Alert,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  TextField,
} from "@mui/material";
import { deleteTimeEntry, duplicateTimeEntry } from "@/lib/actions/timesheet";
import { initialActionState } from "@/lib/actions/types";
import type { ProjectWithTasks, TimeEntryResponse } from "@/lib/api/types";
import EntryFormDialog from "./EntryFormDialog";

interface EntryRowActionsProps {
  entry: TimeEntryResponse;
  projects: ProjectWithTasks[];
  editable: boolean;
}

export default function EntryRowActions({ entry, projects, editable }: EntryRowActionsProps) {
  if (!editable) {
    return null;
  }

  return (
    <Stack direction="row" spacing={0.5} sx={{ justifyContent: "flex-end" }}>
      <EntryFormDialog projects={projects} defaultDate={entry.entryDate} entry={entry} />
      <DuplicateButton entry={entry} />
      <DeleteButton entry={entry} />
    </Stack>
  );
}

function DuplicateButton({ entry }: { entry: TimeEntryResponse }) {
  const [open, setOpen] = useState(false);
  const [state, formAction, isPending] = useActionState(duplicateTimeEntry, initialActionState);

  // Same reasoning as EntryFormDialog: adjust state during render via a
  // second useState, not a ref (refs can't be read/written during render).
  const [prevSuccess, setPrevSuccess] = useState(state.success);
  if (state.success !== prevSuccess) {
    setPrevSuccess(state.success);
    if (state.success) {
      setOpen(false);
    }
  }

  return (
    <>
      <Button size="small" onClick={() => setOpen(true)}>
        Duplicate
      </Button>
      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="xs">
        <DialogTitle>Duplicate entry</DialogTitle>
        <form action={formAction}>
          <input type="hidden" name="id" value={entry.id} />
          <DialogContent>
            <Stack spacing={2} sx={{ mt: 1 }}>
              {state.message && !state.success && <Alert severity="error">{state.message}</Alert>}
              <TextField
                name="entryDate"
                label="New date"
                type="date"
                required
                fullWidth
                slotProps={{ inputLabel: { shrink: true } }}
                defaultValue={entry.entryDate}
                error={Boolean(state.fieldErrors?.entryDate)}
                helperText={state.fieldErrors?.entryDate?.[0]}
              />
            </Stack>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="submit" variant="contained" disabled={isPending}>
              {isPending ? "Duplicating..." : "Duplicate"}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </>
  );
}

function DeleteButton({ entry }: { entry: TimeEntryResponse }) {
  const formRef = useRef<HTMLFormElement>(null);
  const [state, formAction, isPending] = useActionState(deleteTimeEntry, initialActionState);

  return (
    <form
      ref={formRef}
      action={formAction}
      onSubmit={(e) => {
        if (!confirm("Delete this entry? This can't be undone.")) {
          e.preventDefault();
        }
      }}
    >
      <input type="hidden" name="id" value={entry.id} />
      <Button size="small" color="error" type="submit" disabled={isPending}>
        {isPending ? "Deleting..." : "Delete"}
      </Button>
      {state.message && !state.success && (
        <Alert severity="error" sx={{ mt: 1 }}>
          {state.message}
        </Alert>
      )}
    </form>
  );
}
