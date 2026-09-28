import { Alert, Paper, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from "@mui/material";
import EventBusyIcon from "@mui/icons-material/EventBusy";
import { getWeekView } from "@/lib/api/timesheet";
import { getProjectsWithTasks } from "@/lib/api/projects";
import { formatDayLabel, mondayOf } from "@/lib/dates";
import PageHeader from "@/components/PageHeader";
import WeekNavHeader from "@/components/WeekNavHeader";
import StatusBanner from "@/components/StatusBanner";
import EmptyState from "@/components/EmptyState";
import EntryFormDialog from "./EntryFormDialog";
import EntryRowActions from "./EntryRowActions";
import SubmitWeekButton from "./SubmitWeekButton";

interface TimesheetPageProps {
  searchParams: Promise<{ weekStart?: string }>;
}

export default async function TimesheetPage({ searchParams }: TimesheetPageProps) {
  const params = await searchParams;
  const weekStart = params.weekStart ?? mondayOf(new Date());

  const [week, projects] = await Promise.all([getWeekView(weekStart), getProjectsWithTasks()]);

  const editable = week.state === "OPEN" || week.state === "SENT_BACK";

  return (
    <Stack spacing={3}>
      <PageHeader
        title="Timesheet"
        description="Record time against projects and tasks, day by day."
        actions={<WeekNavHeader weekStart={week.weekStart} weekEnd={week.weekEnd} basePath="/timesheet" />}
      />

      <StatusBanner state={week.state} comment={week.comment} context="self" />

      {projects.length === 0 ? (
        <Alert severity="warning">No active projects yet - ask an admin to create one before recording time.</Alert>
      ) : (
        editable && <EntryFormDialog projects={projects} defaultDate={weekStart} />
      )}

      {week.days.map((day) => (
        <Paper key={day.date} variant="outlined" sx={{ p: 2 }}>
          <Stack direction="row" sx={{ justifyContent: "space-between", mb: 1 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
              {formatDayLabel(day.date)}
            </Typography>
            <Typography variant="subtitle1">{day.totalHours} h</Typography>
          </Stack>

          {day.entries.length === 0 ? (
            <EmptyState compact title="No entries" description="Nothing recorded for this day yet." icon={<EventBusyIcon />} />
          ) : (
            <TableContainer>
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
                    <TableRow key={entry.id} hover>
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
            </TableContainer>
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
