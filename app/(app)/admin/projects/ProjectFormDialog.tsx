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
import { createProject, updateProject } from "@/lib/actions/admin";
import { initialActionState } from "@/lib/actions/types";
import type { ProjectResponse } from "@/lib/api/types";

export default function ProjectFormDialog({ project }: { project?: ProjectResponse }) {
  const isEdit = Boolean(project);
  const [open, setOpen] = useState(false);
  const [state, formAction, isPending] = useActionState(isEdit ? updateProject : createProject, initialActionState);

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
          Add project
        </Button>
      )}

      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>{isEdit ? `Edit ${project!.name}` : "Add project"}</DialogTitle>
        <form action={formAction}>
          {isEdit && <input type="hidden" name="id" value={project!.id} />}
          <DialogContent>
            <Stack spacing={2} sx={{ mt: 1 }}>
              {state.message && !state.success && <Alert severity="error">{state.message}</Alert>}

              <TextField
                name="name"
                label="Name"
                required
                fullWidth
                defaultValue={project?.name ?? ""}
                error={Boolean(state.fieldErrors?.name)}
                helperText={state.fieldErrors?.name?.[0]}
              />

              {isEdit && (
                <TextField name="active" select label="Status" required fullWidth defaultValue={String(project!.active)}>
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
