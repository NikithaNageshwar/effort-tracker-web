import { Alert, Button, Chip, Paper, Stack, Table, TableBody, TableCell, TableHead, TableRow, Typography } from "@mui/material";
import { getWeekView } from "@/lib/api/timesheet";
import { getProjectsWithTasks } from "@/lib/api/projects";
import { addDays, formatDayLabel, formatWeekLabel, mondayOf } from "@/lib/dates";
import EntryFormDialog from "./EntryFormDialog";
import EntryRowActions from "./EntryRowActions";
import SubmitWeekButton from "./SubmitWeekButton";
import type { WeekState } from "@/lib/api/types";

interface TimesheetPageProps {
  searchParams: Promise<{ weekStart?: string }>;
}

export default async function TimesheetPage({ searchParams }: TimesheetPageProps) {
  const params = await searchParams;
  const weekStart = params.weekStart ?? mondayOf(new Date());

  const [week, projects] = await Promise.all([getWeekView(weekStart), getProjectsWithTasks()]);

  const editable = week.state === "OPEN" || week.state === "SENT_BACK";
  const banner = stateBanner(week.state);

  return (
    <Stack spacing={3}>
      <Stack
        direction="row"
        sx={{ alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 1 }}
      >
        <Typography variant="h4" component="h1">
          Timesheet
        </Typography>
        <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
          <Button href={`/timesheet?weekStart=${addDays(weekStart, -7)}`}>Previous week</Button>
          <Chip label={formatWeekLabel(week.weekStart, week.weekEnd)} />
          <Button href={`/timesheet?weekStart=${addDays(weekStart, 7)}`}>Next week</Button>
        </Stack>
      </Stack>

      <Alert severity={banner.severity}>
        {banner.text}
        {week.comment && ` - "${week.comment}"`}
      </Alert>

      {projects.length === 0 ? (
        <Alert severity="warning">No active projects yet - ask an admin to create one before recording time.</Alert>
      ) : (
        editable && <EntryFormDialog projects={projects} defaultDate={weekStart} />
      )}

      {week.days.map((day) => (
        <Paper key={day.date} variant="outlined" sx={{ p: 2 }}>
          <Stack direction="row" sx={{ justifyContent: "space-between", mb: 1 }}>
            <Typography variant="subtitle1">{formatDayLabel(day.date)}</Typography>
            <Typography variant="subtitle1">{day.totalHours} h</Typography>
          </Stack>

          {day.entries.length === 0 ? (
            <Typography variant="body2" color="text.secondary">
              No entries
            </Typography>
          ) : (
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell>Project</TableCell>
                  <TableCell>Task</TableCell>
                  <TableCell>Hours</TableCell>
                  <TableCell>Description</TableCell>
                  <TableCell>State</TableCell>
                  {editable && <TableCell align="right">Actions</TableCell>}
                </TableRow>
              </TableHead>
              <TableBody>
                {day.entries.map((entry) => (
                  <TableRow key={entry.id}>
                    <TableCell>{entry.projectName}</TableCell>
                    <TableCell>{entry.taskName}</TableCell>
                    <TableCell>{entry.hours}</TableCell>
                    <TableCell>{entry.description}</TableCell>
                    <TableCell>{entry.workState === "FINISHED" ? "Finished" : "In progress"}</TableCell>
                    {editable && (
                      <TableCell align="right">
                        <EntryRowActions entry={entry} projects={projects} editable={editable} />
                      </TableCell>
                    )}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </Paper>
      ))}

      <Paper variant="outlined" sx={{ p: 2 }}>
        <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center" }}>
          <Typography variant="h6">Week total: {week.totalHours} h</Typography>
          {editable && <SubmitWeekButton weekStart={weekStart} />}
        </Stack>
      </Paper>
    </Stack>
  );
}

function stateBanner(state: WeekState): { severity: "info" | "warning" | "success" | "error"; text: string } {
  switch (state) {
    case "OPEN":
      return { severity: "info", text: "This week is open - add, edit, or remove entries freely." };
    case "SUBMITTED":
      return { severity: "warning", text: "Submitted - waiting for your manager to review it." };
    case "SENT_BACK":
      return { severity: "error", text: "Sent back for correction." };
    case "AGREED":
      return { severity: "success", text: "Agreed - this week is closed and can no longer be changed." };
  }
}
