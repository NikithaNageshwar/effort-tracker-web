import { Button, Chip, Paper, Stack, Table, TableBody, TableCell, TableHead, TableRow, Typography } from "@mui/material";
import { getAllTasks, getProject } from "@/lib/api/projects";
import TaskFormDialog from "./TaskFormDialog";

interface TasksPageProps {
  params: Promise<{ projectId: string }>;
}

export default async function AdminTasksPage({ params }: TasksPageProps) {
  const { projectId: projectIdParam } = await params;
  const projectId = Number(projectIdParam);

  const [project, tasks] = await Promise.all([getProject(projectId), getAllTasks(projectId)]);

  return (
    <Stack spacing={3}>
      <Stack direction="row" sx={{ alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 1 }}>
        <Typography variant="h4" component="h1">
          Tasks - {project.name}
        </Typography>
        <Stack direction="row" spacing={1}>
          <Button href="/admin/projects">Back to projects</Button>
          <TaskFormDialog projectId={projectId} />
        </Stack>
      </Stack>

      <Paper variant="outlined">
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Status</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {tasks.map((task) => (
              <TableRow key={task.id}>
                <TableCell>{task.name}</TableCell>
                <TableCell>
                  <Chip size="small" label={task.active ? "Active" : "Inactive"} color={task.active ? "success" : "default"} />
                </TableCell>
                <TableCell align="right">
                  <TaskFormDialog projectId={projectId} task={task} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Stack>
  );
}
