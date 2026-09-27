import { Chip, Paper, Stack, Table, TableBody, TableCell, TableHead, TableRow, Typography } from "@mui/material";
import { getPeople } from "@/lib/api/people";
import { getTeams } from "@/lib/api/teams";
import TeamFormDialog from "./TeamFormDialog";
import { AddMemberDialog, RemoveMemberButton } from "./MemberActions";

export default async function AdminTeamsPage() {
  const [teams, people] = await Promise.all([getTeams(), getPeople()]);
  const activePeople = people.filter((p) => p.active);

  return (
    <Stack spacing={3}>
      <Stack direction="row" sx={{ alignItems: "center", justifyContent: "space-between" }}>
        <Typography variant="h4" component="h1">
          Teams
        </Typography>
        <TeamFormDialog people={activePeople} />
      </Stack>

      {teams.map((team) => {
        const memberIds = new Set(team.members.map((m) => m.personId));
        const candidates = activePeople.filter((p) => !memberIds.has(p.id));

        return (
          <Paper key={team.id} variant="outlined" sx={{ p: 2 }}>
            <Stack direction="row" sx={{ alignItems: "center", justifyContent: "space-between", mb: 1 }}>
              <Stack>
                <Typography variant="h6">{team.name}</Typography>
                <Typography variant="body2" color="text.secondary">
                  Manager: {team.managerFullName}
                </Typography>
              </Stack>
              <Stack direction="row" spacing={1}>
                <AddMemberDialog teamId={team.id} candidates={candidates} />
                <TeamFormDialog people={activePeople} team={team} />
              </Stack>
            </Stack>

            {team.members.length === 0 ? (
              <Typography variant="body2" color="text.secondary">
                No members yet.
              </Typography>
            ) : (
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Member</TableCell>
                    <TableCell align="right">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {team.members.map((m) => (
                    <TableRow key={m.personId}>
                      <TableCell>
                        {m.fullName}
                        {m.personId === team.managerPersonId && <Chip size="small" label="Manager" sx={{ ml: 1 }} />}
                      </TableCell>
                      <TableCell align="right">
                        <RemoveMemberButton teamId={team.id} personId={m.personId} fullName={m.fullName} />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </Paper>
        );
      })}
    </Stack>
  );
}
