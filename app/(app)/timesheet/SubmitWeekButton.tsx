"use client";

import { useActionState } from "react";
import { Alert, Button, Stack } from "@mui/material";
import { submitWeek } from "@/lib/actions/timesheet";
import { initialActionState } from "@/lib/actions/types";

export default function SubmitWeekButton({ weekStart }: { weekStart: string }) {
  const [state, formAction, isPending] = useActionState(submitWeek, initialActionState);

  return (
    <Stack spacing={1} sx={{ alignItems: "flex-end" }}>
      <form action={formAction}>
        <input type="hidden" name="weekStart" value={weekStart} />
        <Button type="submit" variant="contained" disabled={isPending}>
          {isPending ? "Submitting..." : "Submit week"}
        </Button>
      </form>
      {state.message && !state.success && <Alert severity="error">{state.message}</Alert>}
    </Stack>
  );
}
