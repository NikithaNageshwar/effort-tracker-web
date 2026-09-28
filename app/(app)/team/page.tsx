import { Button, Paper, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Tooltip, Typography } from "@mui/material";
import GroupsIcon from "@mui/icons-material/Groups";
import PersonOffIcon from "@mui/icons-material/PersonOff";
import { getTeams, getTeamWeekStatus } from "@/lib/api/teams";
import { getCurrentUser } from "@/lib/auth/currentUser";
import { addDays, formatRelativeTime, mondayOf } from "@/lib/dates";
import PageHeader from "@/components/PageHeader";
import WeekNavHeader from "@/components/WeekNavHeader";
import WeekStateChip from "@/components/WeekStateChip";
import EmptyState from "@/components/EmptyState";

interface TeamPageProps {
  searchParams: Promise<{ weekStart?: string }>;
}

export default async function TeamPage({ searchParams }: TeamPageProps) {
  const params = await searchParams;
  const weekStart = params.weekStart ?? mondayOf(new Date());
  const weekEnd = addDays(weekStart, 6);

  const [user, allTeams] = await Promise.all([getCurrentUser(), getTeams()]);
  const managedTeams = allTeams.filter((t) => t.managerPersonId === user?.personId);

  if (managedTeams.length === 0) {
    return (
      <Stack spacing={3}>
        <PageHeader title="Team" />
        <EmptyState
          title="You don't manage any team yet"
          description="Once you're assigned as a team's manager, its members and their weekly status will show up here."
          icon={<GroupsIcon />}
        />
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
      <PageHeader
        title="Team"
        description="Review your team's submitted hours and week status."
        actions={<WeekNavHeader weekStart={weekStart} weekEnd={weekEnd} basePath="/team" />}
      />

      {teamsWithStatus.map(({ team, statuses }) => (
        <Paper key={team.id} variant="outlined" sx={{ p: 2 }}>
          <Typography variant="h6" gutterBottom>
            {team.name}
          </Typography>

          {statuses.length === 0 ? (
            <EmptyState compact title="No members on this team yet" icon={<PersonOffIcon />} />
          ) : (
            <TableContainer>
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
                    <TableRow key={s.personId} hover>
                      <TableCell>{s.fullName}</TableCell>
                      <TableCell>
                        <WeekStateChip state={s.state} />
                      </TableCell>
                      <TableCell>
                        {s.submittedAt ? (
                          <Tooltip title={new Date(s.submittedAt).toLocaleString()}>
                            <span>{formatRelativeTime(s.submittedAt)}</span>
                          </Tooltip>
                        ) : (
                          "-"
                        )}
                      </TableCell>
                      <TableCell align="right">
                        <Button size="small" href={`/team/${team.id}/${s.personId}?weekStart=${weekStart}`}>
                          Review
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </Paper>
      ))}
    </Stack>
  );
}
