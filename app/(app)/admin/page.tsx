import { Card, CardActionArea, CardContent, Stack, Typography } from "@mui/material";

const sections = [
  { href: "/admin/people", title: "People", description: "Create, rename, deactivate people, assign roles." },
  { href: "/admin/projects", title: "Projects", description: "Create projects and the tasks within them." },
  { href: "/admin/teams", title: "Teams", description: "Create teams, assign managers, manage members." },
];

export default function AdminPage() {
  return (
    <Stack spacing={3}>
      <Typography variant="h4" component="h1">
        Admin
      </Typography>
      <Stack direction="row" sx={{ flexWrap: "wrap", gap: 2 }}>
        {sections.map((s) => (
          <Card key={s.href} variant="outlined" sx={{ width: 280 }}>
            <CardActionArea href={s.href} sx={{ p: 2, height: "100%" }}>
              <CardContent sx={{ p: 0 }}>
                <Typography variant="h6" gutterBottom>
                  {s.title}
                </Typography>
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
