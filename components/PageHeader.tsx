import type { ReactNode } from "react";
import { Stack, Typography } from "@mui/material";

interface PageHeaderProps {
  title: string;
  description?: string;
  actions?: ReactNode;
}

// Title + optional description + a right-aligned actions slot - the
// "Page header -> description -> actions" structure used at the top of
// every page in the redesign, instead of each page hand-rolling its own
// header row.
export default function PageHeader({ title, description, actions }: PageHeaderProps) {
  return (
    <Stack
      direction="row"
      sx={{ justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 2, mb: 3 }}
    >
      <Stack spacing={0.5}>
        <Typography variant="h4" component="h1">
          {title}
        </Typography>
        {description && (
          <Typography variant="body1" color="text.secondary">
            {description}
          </Typography>
        )}
      </Stack>
      {actions && (
        <Stack direction="row" spacing={1} sx={{ alignItems: "center", flexWrap: "wrap" }}>
          {actions}
        </Stack>
      )}
    </Stack>
  );
}
