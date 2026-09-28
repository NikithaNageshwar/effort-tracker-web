import { Button, Stack } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { getAllTasks, getProject } from "@/lib/api/projects";
import PageHeader from "@/components/PageHeader";
import TaskFormDialog from "./TaskFormDialog";
import TasksTable from "./TasksTable";

interface TasksPageProps {
  params: Promise<{ projectId: string }>;
}

export default async function AdminTasksPage({ params }: TasksPageProps) {
  const { projectId: projectIdParam } = await params;
  const projectId = Number(projectIdParam);

  const [project, tasks] = await Promise.all([getProject(projectId), getAllTasks(projectId)]);

  return (
    <Stack spacing={2}>
      <PageHeader
        title={`Tasks — ${project.name}`}
        actions={
          <>
            <Button href="/admin/projects" startIcon={<ArrowBackIcon />}>
              Back to projects
            </Button>
            <TaskFormDialog projectId={projectId} />
          </>
        }
      />
      <TasksTable projectId={projectId} tasks={tasks} />
    </Stack>
  );
}
