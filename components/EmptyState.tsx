import type { ReactNode } from "react";
import { Stack, Typography } from "@mui/material";
import InboxIcon from "@mui/icons-material/Inbox";

interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: ReactNode;
  action?: ReactNode;
  compact?: boolean;
}

// Icon + title + description + optional action - for every "nothing here
// yet" case, instead of a bare line of muted text.
export default function EmptyState({ title, description, icon, action, compact = false }: EmptyStateProps) {
  return (
    <Stack
      spacing={1}
      sx={{
        alignItems: "center",
        textAlign: "center",
        py: compact ? 3 : 6,
        color: "text.secondary",
      }}
    >
      <Stack
        sx={{
          width: 48,
          height: 48,
          borderRadius: "50%",
          alignItems: "center",
          justifyContent: "center",
          bgcolor: "action.hover",
          color: "text.disabled",
        }}
      >
        {icon ?? <InboxIcon />}
      </Stack>
      <Typography variant="subtitle1" color="text.primary" sx={{ fontWeight: 600 }}>
        {title}
      </Typography>
      {description && <Typography variant="body2">{description}</Typography>}
      {action}
    </Stack>
  );
}
