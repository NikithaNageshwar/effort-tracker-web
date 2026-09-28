import { Card, CardActionArea, CardContent, Stack, Typography } from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";
import FolderIcon from "@mui/icons-material/Folder";
import GroupIcon from "@mui/icons-material/Group";
import PageHeader from "@/components/PageHeader";

const sections = [
  { href: "/admin/people", title: "People", description: "Create, rename, deactivate people, assign roles.", icon: PersonIcon },
  { href: "/admin/projects", title: "Projects", description: "Create projects and the tasks within them.", icon: FolderIcon },
  { href: "/admin/teams", title: "Teams", description: "Create teams, assign managers, manage members.", icon: GroupIcon },
];

export default function AdminPage() {
  return (
    <Stack spacing={3}>
      <PageHeader title="Admin" description="Manage the people, projects, and teams behind the numbers." />
      <Stack direction="row" sx={{ flexWrap: "wrap", gap: 2 }}>
        {sections.map((s) => (
          <Card key={s.href} variant="outlined" sx={{ width: 280 }}>
            <CardActionArea href={s.href} sx={{ p: 2, height: "100%" }}>
              <CardContent sx={{ p: 0 }}>
                <Stack direction="row" spacing={1.5} sx={{ alignItems: "center", mb: 1 }}>
                  <s.icon color="primary" />
                  <Typography variant="h6">{s.title}</Typography>
                </Stack>
                <Typography variant="body2" color="text.secondary">
                  {s.description}
                </Typography>
              </CardContent>
            </CardActionArea>
          </Card>
        ))}
      </Stack>
    </Stack>
  );
}
