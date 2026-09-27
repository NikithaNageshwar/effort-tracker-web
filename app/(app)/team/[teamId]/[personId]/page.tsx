import { Alert, Button, Paper, Stack, Table, TableBody, TableCell, TableHead, TableRow, Typography } from "@mui/material";
import { notFound } from "next/navigation";
import { getTeam } from "@/lib/api/teams";
import { getPersonWeekView } from "@/lib/api/timesheet";
import { formatDayLabel, formatWeekLabel, mondayOf } from "@/lib/dates";
import type { WeekState } from "@/lib/api/types";
import ReviewActions from "./ReviewActions";

interface ReviewPageProps {
  params: Promise<{ teamId: string; personId: string }>;
  searchParams: Promise<{ weekStart?: string }>;
}

export default async function ReviewPage({ params, searchParams }: ReviewPageProps) {
  const { teamId: teamIdParam, personId: personIdParam } = await params;
  const { weekStart: weekStartParam } = await searchParams;

  const teamId = Number(teamIdParam);
  const personId = Number(personIdParam);
  const weekStart = weekStartParam ?? mondayOf(new Date());

  const [team, week] = await Promise.all([getTeam(teamId), getPersonWeekView(personId, weekStart)]);
  const member = team.members.find((m) => m.personId === personId);
  if (!member) {
    notFound();
  }

  const banner = stateBanner(week.state);

  return (
    <Stack spacing={3}>
      <Stack direction="row" sx={{ alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 1 }}>
        <Typography variant="h4" component="h1">
          {member.fullName}&apos;s week
        </Typography>
        <Button href="/team">Back to team</Button>
      </Stack>

      <Typography color="text.secondary">{formatWeekLabel(week.weekStart, week.weekEnd)}</Typography>

      <Alert severity={banner.severity}>
        {banner.text}
        {week.comment && ` - "${week.comment}"`}
      </Alert>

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
          {week.state === "SUBMITTED" && <ReviewActions teamId={teamId} personId={personId} weekStart={weekStart} />}
        </Stack>
      </Paper>
    </Stack>
  );
}

function stateBanner(state: WeekState): { severity: "info" | "warning" | "success" | "error"; text: string } {
  switch (state) {
    case "OPEN":
      return { severity: "info", text: "Not yet submitted." };
    case "SUBMITTED":
      return { severity: "warning", text: "Waiting for your decision." };
    case "SENT_BACK":
      return { severity: "error", text: "Sent back for correction." };
    case "AGREED":
      return { severity: "success", text: "Agreed - closed." };
  }
}
