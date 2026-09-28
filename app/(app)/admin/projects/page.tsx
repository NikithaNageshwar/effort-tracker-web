import { Stack } from "@mui/material";
import { getAllProjects } from "@/lib/api/projects";
import PageHeader from "@/components/PageHeader";
import ProjectFormDialog from "./ProjectFormDialog";
import ProjectsTable from "./ProjectsTable";

export default async function AdminProjectsPage() {
  const projects = await getAllProjects();

  return (
    <Stack spacing={2}>
      <PageHeader title="Projects" description="Create projects and the tasks within them." actions={<ProjectFormDialog />} />
      <ProjectsTable projects={projects} />
    </Stack>
  );
}
