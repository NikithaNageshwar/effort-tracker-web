import { Alert, Button, Chip, Paper, Stack, Table, TableBody, TableCell, TableHead, TableRow, Typography } from "@mui/material";
import { getTeams, getTeamWeekStatus } from "@/lib/api/teams";
import { getCurrentUser } from "@/lib/auth/currentUser";
import { addDays, formatWeekLabel, mondayOf } from "@/lib/dates";
import type { WeekState } from "@/lib/api/types";

interface TeamPageProps {
  searchParams: Promise<{ weekStart?: string }>;
}

export default async function TeamPage({ searchParams }: TeamPageProps) {
  const params = await searchParams;
  const weekStart = params.weekStart ?? mondayOf(new Date());

  const [user, allTeams] = await Promise.all([getCurrentUser(), getTeams()]);
  const managedTeams = allTeams.filter((t) => t.managerPersonId === user?.personId);

  if (managedTeams.length === 0) {
    return (
      <Stack spacing={3}>
        <Typography variant="h4" component="h1">
          Team
        </Typography>
        <Alert severity="info">You don&apos;t manage any team yet.</Alert>
      </Stack>
    );
  }

  const teamsWithStatus = await Promise.all(
    managedTeams.map(async (team) => ({
      team,
      statuses: await getTeamWeekStatus(team.id, weekStart),
    })),
  );

  return (
    <Stack spacing={3}>
      <Stack direction="row" sx={{ alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 1 }}>
        <Typography variant="h4" component="h1">
          Team
        </Typography>
        <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
          <Button href={`/team?weekStart=${addDays(weekStart, -7)}`}>Previous week</Button>
          <Chip label={formatWeekLabel(weekStart, addDays(weekStart, 6))} />
          <Button href={`/team?weekStart=${addDays(weekStart, 7)}`}>Next week</Button>
        </Stack>
      </Stack>

      {teamsWithStatus.map(({ team, statuses }) => (
        <Paper key={team.id} variant="outlined" sx={{ p: 2 }}>
          <Typography variant="h6" gutterBottom>
            {team.name}
          </Typography>

          {statuses.length === 0 ? (
            <Typography variant="body2" color="text.secondary">
              No members on this team yet.
            </Typography>
          ) : (
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell>Member</TableCell>
                  <TableCell>State</TableCell>
                  <TableCell>Submitted</TableCell>
                  <TableCell align="right">Action</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {statuses.map((s) => (
                  <TableRow key={s.personId}>
                    <TableCell>{s.fullName}</TableCell>
                    <TableCell>
                      <StateChip state={s.state} />
                    </TableCell>
                    <TableCell>{s.submittedAt ? new Date(s.submittedAt).toLocaleString() : "-"}</TableCell>
                    <TableCell align="right">
                      <Button
                        size="small"
                        href={`/team/${team.id}/${s.personId}?weekStart=${weekStart}`}
                      >
                        Review
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </Paper>
      ))}
    </Stack>
  );
}

function StateChip({ state }: { state: WeekState }) {
  const map: Record<WeekState, { label: string; color: "default" | "warning" | "error" | "success" }> = {
    OPEN: { label: "Open", color: "default" },
    SUBMITTED: { label: "Submitted", color: "warning" },
    SENT_BACK: { label: "Sent back", color: "error" },
    AGREED: { label: "Agreed", color: "success" },
  };
  const { label, color } = map[state];
  return <Chip size="small" label={label} color={color} />;
}
