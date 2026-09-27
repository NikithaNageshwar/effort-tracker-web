"use client";

import { useActionState, useState } from "react";
import { Alert, Button, Dialog, DialogActions, DialogContent, DialogTitle, Stack, TextField } from "@mui/material";
import { agreeWeek, sendBackWeek } from "@/lib/actions/weeks";
import { initialActionState } from "@/lib/actions/types";

interface ReviewActionsProps {
  teamId: number;
  personId: number;
  weekStart: string;
}

export default function ReviewActions({ teamId, personId, weekStart }: ReviewActionsProps) {
  return (
    <Stack direction="row" spacing={1}>
      <AgreeButton teamId={teamId} personId={personId} weekStart={weekStart} />
      <SendBackButton teamId={teamId} personId={personId} weekStart={weekStart} />
    </Stack>
  );
}

function hiddenFields(teamId: number, personId: number, weekStart: string) {
  return (
    <>
      <input type="hidden" name="teamId" value={teamId} />
      <input type="hidden" name="personId" value={personId} />
      <input type="hidden" name="weekStart" value={weekStart} />
    </>
  );
}

function AgreeButton({ teamId, personId, weekStart }: ReviewActionsProps) {
  const [state, formAction, isPending] = useActionState(agreeWeek, initialActionState);

  return (
    <form action={formAction}>
      {hiddenFields(teamId, personId, weekStart)}
      <Button type="submit" variant="contained" color="success" disabled={isPending}>
        {isPending ? "Agreeing..." : "Agree"}
      </Button>
      {state.message && !state.success && (
        <Alert severity="error" sx={{ mt: 1 }}>
          {state.message}
        </Alert>
      )}
    </form>
  );
}

function SendBackButton({ teamId, personId, weekStart }: ReviewActionsProps) {
  const [open, setOpen] = useState(false);
  const [state, formAction, isPending] = useActionState(sendBackWeek, initialActionState);

  const [prevSuccess, setPrevSuccess] = useState(state.success);
  if (state.success !== prevSuccess) {
    setPrevSuccess(state.success);
    if (state.success) {
      setOpen(false);
    }
  }

  return (
    <>
      <Button variant="outlined" color="error" onClick={() => setOpen(true)}>
        Send back
      </Button>
      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>Send this week back</DialogTitle>
        <form action={formAction}>
          {hiddenFields(teamId, personId, weekStart)}
          <DialogContent>
            <Stack spacing={2} sx={{ mt: 1 }}>
              {state.message && !state.success && <Alert severity="error">{state.message}</Alert>}
              <TextField
                name="comment"
                label="What needs to change?"
                multiline
                minRows={3}
                required
                fullWidth
                autoFocus
                error={Boolean(state.fieldErrors?.comment)}
                helperText={state.fieldErrors?.comment?.[0]}
              />
            </Stack>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="submit" variant="contained" color="error" disabled={isPending}>
              {isPending ? "Sending..." : "Send back"}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </>
  );
}
