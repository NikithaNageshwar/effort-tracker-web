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
import { createTask, updateTask } from "@/lib/actions/admin";
import { initialActionState } from "@/lib/actions/types";
import type { TaskResponse } from "@/lib/api/types";

export default function TaskFormDialog({ projectId, task }: { projectId: number; task?: TaskResponse }) {
  const isEdit = Boolean(task);
  const [open, setOpen] = useState(false);
  const [state, formAction, isPending] = useActionState(isEdit ? updateTask : createTask, initialActionState);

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
          Add task
        </Button>
      )}

      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>{isEdit ? `Edit ${task!.name}` : "Add task"}</DialogTitle>
        <form action={formAction}>
          <input type="hidden" name="projectId" value={projectId} />
          {isEdit && <input type="hidden" name="taskId" value={task!.id} />}
          <DialogContent>
            <Stack spacing={2} sx={{ mt: 1 }}>
              {state.message && !state.success && <Alert severity="error">{state.message}</Alert>}

              <TextField
                name="name"
                label="Name"
                required
                fullWidth
                defaultValue={task?.name ?? ""}
                error={Boolean(state.fieldErrors?.name)}
                helperText={state.fieldErrors?.name?.[0]}
              />

              {isEdit && (
                <TextField name="active" select label="Status" required fullWidth defaultValue={String(task!.active)}>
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
