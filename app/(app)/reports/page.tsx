import {
  Alert,
  Box,
  Button,
  MenuItem,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import { ApiError } from "@/lib/api/client";
import { getReport } from "@/lib/api/reports";
import { getTeams } from "@/lib/api/teams";
import { getProjectsWithTasks } from "@/lib/api/projects";
import { getCurrentUser } from "@/lib/auth/currentUser";
import { addDays, mondayOf } from "@/lib/dates";
import type { ReportResponse } from "@/lib/api/types";
import SimpleBarChart from "./SimpleBarChart";

interface ReportsPageProps {
  searchParams: Promise<{
    from?: string;
    to?: string;
    teamId?: string;
    projectId?: string;
    weekState?: string;
  }>;
}

export default async function ReportsPage({ searchParams }: ReportsPageProps) {
  const params = await searchParams;
  const defaultTo = addDays(mondayOf(new Date()), 6);
  const defaultFrom = addDays(defaultTo, -27); // four weeks, inclusive

  const from = params.from ?? defaultFrom;
  const to = params.to ?? defaultTo;
  const teamId = params.teamId ? Number(params.teamId) : undefined;
  const projectId = params.projectId ? Number(params.projectId) : undefined;
  const weekState = params.weekState || undefined;

  const [user, allTeams, projects] = await Promise.all([getCurrentUser(), getTeams(), getProjectsWithTasks()]);
  const managedTeams = allTeams.filter((t) => t.managerPersonId === user?.personId);

  let report: ReportResponse | null = null;
  let loadError: string | null = null;
  try {
    report = await getReport({ from, to, teamId, projectId, weekState });
  } catch (error) {
    loadError = error instanceof ApiError ? error.message : "Could not load the report.";
  }

  const exportQuery = new URLSearchParams({ from, to });
  if (teamId) exportQuery.set("teamId", String(teamId));
  if (projectId) exportQuery.set("projectId", String(projectId));
  if (weekState) exportQuery.set("weekState", weekState);

  return (
    <Stack spacing={3}>
      <Typography variant="h4" component="h1">
        Reports
      </Typography>

      <Paper variant="outlined" sx={{ p: 2 }}>
        <Box component="form" method="GET">
          <Stack direction="row" sx={{ flexWrap: "wrap", gap: 2, alignItems: "center" }}>
            <TextField
              name="from"
              label="From"
              type="date"
              defaultValue={from}
              slotProps={{ inputLabel: { shrink: true } }}
            />
            <TextField
              name="to"
              label="To"
              type="date"
              defaultValue={to}
              slotProps={{ inputLabel: { shrink: true } }}
            />
            {managedTeams.length > 0 && (
              <TextField name="teamId" select label="Scope" defaultValue={teamId ?? ""} sx={{ minWidth: 180 }}>
                <MenuItem value="">Just me</MenuItem>
                {managedTeams.map((t) => (
                  <MenuItem key={t.id} value={t.id}>
                    {t.name} (my team)
                  </MenuItem>
                ))}
              </TextField>
            )}
            <TextField name="projectId" select label="Project" defaultValue={projectId ?? ""} sx={{ minWidth: 180 }}>
              <MenuItem value="">All projects</MenuItem>
              {projects.map((p) => (
                <MenuItem key={p.id} value={p.id}>
                  {p.name}
                </MenuItem>
              ))}
            </TextField>
            <TextField name="weekState" select label="Week state" defaultValue={weekState ?? ""} sx={{ minWidth: 160 }}>
              <MenuItem value="">Any state</MenuItem>
              <MenuItem value="OPEN">Open</MenuItem>
              <MenuItem value="SUBMITTED">Submitted</MenuItem>
              <MenuItem value="SENT_BACK">Sent back</MenuItem>
              <MenuItem value="AGREED">Agreed</MenuItem>
            </TextField>
            <Button type="submit" variant="contained">
              Apply
            </Button>
          </Stack>
        </Box>
      </Paper>

      {loadError && <Alert severity="error">{loadError}</Alert>}

      {report && (
        <>
          <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 1 }}>
            <Typography variant="h5">Total: {report.totalHours} h</Typography>
            <Stack direction="row" spacing={1}>
              <Button href={`/api/reports/export?format=xlsx&${exportQuery.toString()}`}>Export Excel</Button>
              <Button href={`/api/reports/export?format=pdf&${exportQuery.toString()}`}>Export PDF</Button>
            </Stack>
          </Stack>

          <ReportSection
            title="By project"
            columnLabel="Project"
            rows={report.byProject.map((p) => ({ label: p.projectName, hours: p.totalHours }))}
          />
          <ReportSection
            title="By week"
            columnLabel="Week starting"
            rows={report.byWeek.map((w) => ({ label: w.weekStart, hours: w.totalHours }))}
          />
          {report.byPerson.length > 1 && (
            <ReportSection
              title="By person"
              columnLabel="Person"
              rows={report.byPerson.map((p) => ({ label: p.fullName, hours: p.totalHours }))}
            />
          )}
        </>
      )}
    </Stack>
  );
}

function ReportSection({
  title,
  columnLabel,
  rows,
}: {
  title: string;
  columnLabel: string;
  rows: { label: string; hours: number }[];
}) {
  return (
    <Paper variant="outlined" sx={{ p: 2 }}>
      <Typography variant="h6" gutterBottom>
        {title}
      </Typography>
      {rows.length === 0 ? (
        <Typography variant="body2" color="text.secondary">
          No data for this period.
        </Typography>
      ) : (
        <Stack spacing={2}>
          <SimpleBarChart data={rows} />
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>{columnLabel}</TableCell>
                <TableCell align="right">Hours</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {rows.map((r) => (
                <TableRow key={r.label}>
                  <TableCell>{r.label}</TableCell>
                  <TableCell align="right">{r.hours}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Stack>
      )}
    </Paper>
  );
}
