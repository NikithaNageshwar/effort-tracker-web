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
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import DownloadIcon from "@mui/icons-material/Download";
import QueryStatsIcon from "@mui/icons-material/QueryStats";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import FolderIcon from "@mui/icons-material/Folder";
import EventNoteIcon from "@mui/icons-material/EventNote";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import { ApiError } from "@/lib/api/client";
import { getReport } from "@/lib/api/reports";
import { getTeams } from "@/lib/api/teams";
import { getProjectsWithTasks } from "@/lib/api/projects";
import { getCurrentUser } from "@/lib/auth/currentUser";
import { addDays, mondayOf } from "@/lib/dates";
import type { ReportResponse } from "@/lib/api/types";
import PageHeader from "@/components/PageHeader";
import MetricCard from "@/components/MetricCard";
import EmptyState from "@/components/EmptyState";
import SimpleBarChart from "./SimpleBarChart";
import LineChartView from "./LineChartView";
import DonutChart from "./DonutChart";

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

  const avgHoursPerWeek =
    report && report.byWeek.length > 0 ? (report.totalHours / report.byWeek.length).toFixed(1) : "0";

  return (
    <Stack spacing={3}>
      <PageHeader title="Effort Analytics" description="Understand where your team's time is going." />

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
            <Box sx={{ flexGrow: 1 }} />
            <Button
              variant="outlined"
              size="small"
              startIcon={<DownloadIcon />}
              href={`/api/reports/export?format=xlsx&${exportQuery.toString()}`}
            >
              Excel
            </Button>
            <Button
              variant="outlined"
              size="small"
              startIcon={<DownloadIcon />}
              href={`/api/reports/export?format=pdf&${exportQuery.toString()}`}
            >
              PDF
            </Button>
          </Stack>
        </Box>
      </Paper>

      {loadError && <Alert severity="error">{loadError}</Alert>}

      {report && report.totalHours === 0 && report.byProject.length === 0 ? (
        <EmptyState
          title="No data for this period"
          description="Try widening the date range or clearing a filter."
          icon={<QueryStatsIcon />}
        />
      ) : (
        report && (
          <>
            <Stack direction="row" sx={{ flexWrap: "wrap", gap: 2 }}>
              <MetricCard label="Total hours" value={`${report.totalHours}h`} icon={<AccessTimeIcon />} />
              <MetricCard label="Projects" value={report.byProject.length} icon={<FolderIcon />} />
              <MetricCard label="Weeks tracked" value={report.byWeek.length} icon={<EventNoteIcon />} />
              <MetricCard label="Avg hours / week" value={`${avgHoursPerWeek}h`} icon={<TrendingUpIcon />} />
            </Stack>

            <ReportSection
              title="Hours by project"
              columnLabel="Project"
              rows={report.byProject.map((p) => ({ label: p.projectName, hours: p.totalHours }))}
              total={report.totalHours}
            />

            {report.byProject.length > 0 && report.byProject.length <= 6 && (
              <Paper variant="outlined" sx={{ p: 2 }}>
                <Typography variant="h6" gutterBottom>
                  Effort distribution
                </Typography>
                <DonutChart data={report.byProject.map((p) => ({ label: p.projectName, hours: p.totalHours }))} />
              </Paper>
            )}

            <Paper variant="outlined" sx={{ p: 2 }}>
              <Typography variant="h6" gutterBottom>
                Hours by week
              </Typography>
              {report.byWeek.length === 0 ? (
                <EmptyState compact title="No data for this period" />
              ) : (
                <Stack spacing={2}>
                  <LineChartView data={report.byWeek.map((w) => ({ label: w.weekStart, hours: w.totalHours }))} />
                  <PercentTable
                    columnLabel="Week starting"
                    rows={report.byWeek.map((w) => ({ label: w.weekStart, hours: w.totalHours }))}
                    total={report.totalHours}
                  />
                </Stack>
              )}
            </Paper>

            {report.byPerson.length > 1 && (
              <ReportSection
                title="Hours by person"
                columnLabel="Person"
                rows={report.byPerson.map((p) => ({ label: p.fullName, hours: p.totalHours }))}
                total={report.totalHours}
              />
            )}
          </>
        )
      )}
    </Stack>
  );
}

function ReportSection({
  title,
  columnLabel,
  rows,
  total,
}: {
  title: string;
  columnLabel: string;
  rows: { label: string; hours: number }[];
  total: number;
}) {
  return (
    <Paper variant="outlined" sx={{ p: 2 }}>
      <Typography variant="h6" gutterBottom>
        {title}
      </Typography>
      {rows.length === 0 ? (
        <EmptyState compact title="No data for this period" />
      ) : (
        <Stack spacing={2}>
          <SimpleBarChart data={rows} />
          <PercentTable columnLabel={columnLabel} rows={rows} total={total} />
        </Stack>
      )}
    </Paper>
  );
}

function PercentTable({
  columnLabel,
  rows,
  total,
}: {
  columnLabel: string;
  rows: { label: string; hours: number }[];
  total: number;
}) {
  return (
    <TableContainer>
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>{columnLabel}</TableCell>
            <TableCell align="right">Hours</TableCell>
            <TableCell align="right">% of total</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((r) => (
            <TableRow key={r.label} hover>
              <TableCell>{r.label}</TableCell>
              <TableCell align="right">{r.hours}</TableCell>
              <TableCell align="right">{total > 0 ? `${((r.hours / total) * 100).toFixed(1)}%` : "-"}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
