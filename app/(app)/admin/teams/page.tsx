import { Stack } from "@mui/material";
import { getPeople } from "@/lib/api/people";
import { getTeams } from "@/lib/api/teams";
import PageHeader from "@/components/PageHeader";
import TeamFormDialog from "./TeamFormDialog";
import TeamsList from "./TeamsList";

export default async function AdminTeamsPage() {
  const [teams, people] = await Promise.all([getTeams(), getPeople()]);
  const activePeople = people.filter((p) => p.active);

  return (
    <Stack spacing={2}>
      <PageHeader
        title="Teams"
        description="Create teams, assign managers, manage members."
        actions={<TeamFormDialog people={activePeople} />}
      />
      <TeamsList teams={teams} activePeople={activePeople} />
    </Stack>
  );
}
