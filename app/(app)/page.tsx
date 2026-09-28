import { Button, Paper, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from "@mui/material";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import EventNoteIcon from "@mui/icons-material/EventNote";
import ListAltIcon from "@mui/icons-material/ListAlt";
import GroupsIcon from "@mui/icons-material/Groups";
import PendingActionsIcon from "@mui/icons-material/PendingActions";
import TaskAltIcon from "@mui/icons-material/TaskAlt";
import PersonIcon from "@mui/icons-material/Person";
import FolderIcon from "@mui/icons-material/Folder";
import GroupIcon from "@mui/icons-material/Group";
import { getCurrentUser } from "@/lib/auth/currentUser";
import { getWeekView } from "@/lib/api/timesheet";
import { getTeams, getTeamWeekStatus } from "@/lib/api/teams";
import { getPeople } from "@/lib/api/people";
import { getAllProjects } from "@/lib/api/projects";
import { mondayOf } from "@/lib/dates";
import PageHeader from "@/components/PageHeader";
import MetricCard from "@/components/MetricCard";
import StatusBanner from "@/components/StatusBanner";
import SimpleBarChart from "./reports/SimpleBarChart";

export default async function HomePage() {
  const user = await getCurrentUser();
  if (!user) return null;

  const weekStart = mondayOf(new Date());
  const [week, teams] = await Promise.all([getWeekView(weekStart), getTeams()]);
  const managedTeams = teams.filter((t) => t.managerPersonId === user.personId);

  const teamStatuses = managedTeams.length > 0
    ? (await Promise.all(managedTeams.map((t) => getTeamWeekStatus(t.id, weekStart)))).flat()
    : [];

  const [people, projects] = user.role === "ADMIN" ? await Promise.all([getPeople(), getAllProjects()]) : [null, null];

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
  const dayChartData = week.days.map((d) => ({
    label: new Date(`${d.date}T00:00:00`).toLocaleDateString(undefined, { weekday: "short" }),
    hours: d.totalHours,
  }));

  return (
    <Stack spacing={4}>
      <PageHeader title={`${greeting}, ${user.email.split("@")[0]}`} description="Here's where things stand this week." />

      {week.state === "SENT_BACK" && <StatusBanner state="SENT_BACK" comment={week.comment} context="self" />}

      <Stack spacing={2}>
        <Typography variant="h6">Your week</Typography>
        <Stack direction="row" sx={{ flexWrap: "wrap", gap: 2 }}>
          <MetricCard label="Total hours" value={`${week.totalHours}h`} icon={<AccessTimeIcon />} />
          <MetricCard
            label="Week state"
            value={week.state.charAt(0) + week.state.slice(1).toLowerCase().replace("_", " ")}
            icon={<EventNoteIcon />}
          />
          <MetricCard
            label="Entries"
            value={week.days.reduce((sum, d) => sum + d.entries.length, 0)}
            icon={<ListAltIcon />}
          />
        </Stack>
        <Paper variant="outlined" sx={{ p: 2 }}>
          <Typography variant="subtitle2" color="text.secondary" gutterBottom>
            Hours by day
          </Typography>
          <SimpleBarChart data={dayChartData} />
        </Paper>
        <Stack direction="row" spacing={1}>
          <Button variant="contained" href="/timesheet">
            Go to timesheet
          </Button>
        </Stack>
      </Stack>

      {managedTeams.length > 0 && (
        <Stack spacing={2}>
          <Typography variant="h6">Your team{managedTeams.length > 1 ? "s" : ""}</Typography>
          <Stack direction="row" sx={{ flexWrap: "wrap", gap: 2 }}>
            <MetricCard label="Team size" value={teamStatuses.length} icon={<GroupsIcon />} />
            <MetricCard
              label="Submitted"
              value={teamStatuses.filter((s) => s.state === "SUBMITTED").length}
              icon={<PendingActionsIcon />}
              accentColor="#fab219"
            />
            <MetricCard
              label="Agreed"
              value={teamStatuses.filter((s) => s.state === "AGREED").length}
              icon={<TaskAltIcon />}
              accentColor="#1baf7a"
            />
          </Stack>
          {teamStatuses.filter((s) => s.state === "OPEN").length > 0 && (
            <Paper variant="outlined" sx={{ p: 2 }}>
              <Typography variant="subtitle2" sx={{ mb: 1 }}>
                Haven&apos;t submitted yet
              </Typography>
              <TableContainer>
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell>Member</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {teamStatuses
                      .filter((s) => s.state === "OPEN")
                      .map((s) => (
                        <TableRow key={s.personId}>
                          <TableCell>{s.fullName}</TableCell>
                        </TableRow>
                      ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Paper>
          )}
          <Stack direction="row">
            <Button variant="outlined" href="/team">
              Go to team
            </Button>
          </Stack>
        </Stack>
      )}

      {user.role === "ADMIN" && people && projects && (
        <Stack spacing={2}>
          <Typography variant="h6">Organization</Typography>
          <Stack direction="row" sx={{ flexWrap: "wrap", gap: 2 }}>
            <MetricCard label="Active people" value={people.filter((p) => p.active).length} icon={<PersonIcon />} />
            <MetricCard label="Projects" value={projects.filter((p) => p.active).length} icon={<FolderIcon />} />
            <MetricCard label="Teams" value={teams.length} icon={<GroupIcon />} />
          </Stack>
          <Stack direction="row">
            <Button variant="outlined" href="/admin">
              Go to admin
            </Button>
          </Stack>
        </Stack>
      )}
    </Stack>
  );
}
