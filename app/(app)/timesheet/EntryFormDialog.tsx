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
import { createTimeEntry, updateTimeEntry } from "@/lib/actions/timesheet";
import { initialActionState } from "@/lib/actions/types";
import type { ProjectWithTasks, TimeEntryResponse } from "@/lib/api/types";

interface EntryFormDialogProps {
  projects: ProjectWithTasks[];
  defaultDate: string;
  entry?: TimeEntryResponse;
}

// Handles both create and edit - which action it uses, and whether an
// "id" hidden field is present, is the only difference between the two.
export default function EntryFormDialog({ projects, defaultDate, entry }: EntryFormDialogProps) {
  const isEdit = Boolean(entry);
  const [open, setOpen] = useState(false);
  const [projectId, setProjectId] = useState(String(entry?.projectId ?? projects[0]?.id ?? ""));
  const [taskId, setTaskId] = useState(String(entry?.taskId ?? ""));
  const [workState, setWorkState] = useState(entry?.workState ?? "IN_PROGRESS");
  const [state, formAction, isPending] = useActionState(
    isEdit ? updateTimeEntry : createTimeEntry,
    initialActionState,
  );

  // Closing the dialog when the action succeeds, without an effect: React's
  // documented "adjusting state" escape hatch is a second useState (never a
  // ref - refs can't be read/written during render) tracking the previous
  // value, compared during render.
  const [prevSuccess, setPrevSuccess] = useState(state.success);
  if (state.success !== prevSuccess) {
    setPrevSuccess(state.success);
    if (state.success) {
      setOpen(false);
    }
  }

  const selectedProject = projects.find((p) => p.id === Number(projectId));
  const tasksForProject = selectedProject?.tasks ?? [];

  return (
    <>
      {isEdit ? (
        <Button size="small" startIcon={<EditIcon />} onClick={() => setOpen(true)}>
          Edit
        </Button>
      ) : (
        <Button variant="contained" startIcon={<AddIcon />} onClick={() => setOpen(true)}>
          Add entry
        </Button>
      )}

      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>{isEdit ? "Edit entry" : "Add entry"}</DialogTitle>
        <form action={formAction}>
          {isEdit && <input type="hidden" name="id" value={entry!.id} />}
          <DialogContent>
            <Stack spacing={2} sx={{ mt: 1 }}>
              {state.message && !state.success && <Alert severity="error">{state.message}</Alert>}

              <TextField
                name="entryDate"
                label="Date"
                type="date"
                required
                fullWidth
                slotProps={{ inputLabel: { shrink: true } }}
                defaultValue={entry?.entryDate ?? defaultDate}
                error={Boolean(state.fieldErrors?.entryDate)}
                helperText={state.fieldErrors?.entryDate?.[0]}
              />

              <TextField
                name="projectId"
                select
                label="Project"
                required
                fullWidth
                value={projectId}
                onChange={(e) => setProjectId(e.target.value)}
                error={Boolean(state.fieldErrors?.projectId)}
                helperText={state.fieldErrors?.projectId?.[0]}
              >
                {projects.map((p) => (
                  <MenuItem key={p.id} value={p.id}>
                    {p.name}
                  </MenuItem>
                ))}
              </TextField>

              <TextField
                name="taskId"
                select
                label="Task"
                required
                fullWidth
                value={taskId}
                onChange={(e) => setTaskId(e.target.value)}
                disabled={tasksForProject.length === 0}
                error={Boolean(state.fieldErrors?.taskId)}
                helperText={state.fieldErrors?.taskId?.[0] ?? (tasksForProject.length === 0 ? "This project has no tasks yet" : "")}
              >
                {tasksForProject.map((t) => (
                  <MenuItem key={t.id} value={t.id}>
                    {t.name}
                  </MenuItem>
                ))}
              </TextField>

              <TextField
                name="hours"
                label="Hours"
                type="number"
                required
                fullWidth
                slotProps={{ htmlInput: { step: 0.25, min: 0.25, max: 24 } }}
                defaultValue={entry?.hours ?? ""}
                error={Boolean(state.fieldErrors?.hours)}
                helperText={state.fieldErrors?.hours?.[0]}
              />

              <TextField
                name="description"
                label="Description"
                multiline
                minRows={2}
                required
                fullWidth
                defaultValue={entry?.description ?? ""}
                error={Boolean(state.fieldErrors?.description)}
                helperText={state.fieldErrors?.description?.[0]}
              />

              <TextField
                name="workState"
                select
                label="State"
                required
                fullWidth
                value={workState}
                onChange={(e) => setWorkState(e.target.value as "IN_PROGRESS" | "FINISHED")}
                error={Boolean(state.fieldErrors?.workState)}
                helperText={state.fieldErrors?.workState?.[0]}
              >
                <MenuItem value="IN_PROGRESS">In progress</MenuItem>
                <MenuItem value="FINISHED">Finished</MenuItem>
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
