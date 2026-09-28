import { Button, Paper, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { notFound } from "next/navigation";
import { getTeam } from "@/lib/api/teams";
import { getPersonWeekView } from "@/lib/api/timesheet";
import { formatDayLabel, formatWeekLabel, mondayOf } from "@/lib/dates";
import PageHeader from "@/components/PageHeader";
import StatusBanner from "@/components/StatusBanner";
import EmptyState from "@/components/EmptyState";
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

  return (
    <Stack spacing={3}>
      <PageHeader
        title={`${member.fullName}'s week`}
        description={formatWeekLabel(week.weekStart, week.weekEnd)}
        actions={
          <Button href="/team" startIcon={<ArrowBackIcon />}>
            Back to team
          </Button>
        }
      />

      <StatusBanner state={week.state} comment={week.comment} context="review" />

      {week.days.map((day) => (
        <Paper key={day.date} variant="outlined" sx={{ p: 2 }}>
          <Stack direction="row" sx={{ justifyContent: "space-between", mb: 1 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
              {formatDayLabel(day.date)}
            </Typography>
            <Typography variant="subtitle1">{day.totalHours} h</Typography>
          </Stack>

          {day.entries.length === 0 ? (
            <EmptyState compact title="No entries" />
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
          {week.state === "SUBMITTED" && <ReviewActions teamId={teamId} personId={personId} weekStart={weekStart} />}
        </Stack>
      </Paper>
    </Stack>
  );
}
