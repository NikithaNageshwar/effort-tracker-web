import type { ReactNode } from "react";
import { Card, CardContent, Stack, Typography, alpha } from "@mui/material";

interface MetricCardProps {
  label: string;
  value: string | number;
  icon?: ReactNode;
  // Optional accent color for the icon container - defaults to primary.
  accentColor?: string;
}

// Matches theme.ts's PRIMARY. A plain string, not a `(theme) => ...`
// callback: sx callbacks can't cross the Server->Client boundary when this
// component is rendered from a Server Component, so the color is resolved
// here instead of read off the theme at render time.
const DEFAULT_ACCENT = "#2a78d6";

// A KPI tile: label, value, optional icon. Used on the dashboard and the
// reports summary row - every value passed in must trace back to a real
// API response, never a placeholder.
export default function MetricCard({ label, value, icon, accentColor }: MetricCardProps) {
  return (
    <Card variant="outlined" sx={{ flex: "1 1 200px", minWidth: 180 }}>
      <CardContent>
        <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
          {icon && (
            <Stack
              sx={{
                width: 44,
                height: 44,
                borderRadius: 2,
                alignItems: "center",
                justifyContent: "center",
                bgcolor: alpha(accentColor ?? DEFAULT_ACCENT, 0.12),
                color: accentColor ?? DEFAULT_ACCENT,
                flexShrink: 0,
              }}
            >
              {icon}
            </Stack>
          )}
          <Stack spacing={0.25}>
            <Typography variant="body2" color="text.secondary">
              {label}
            </Typography>
            <Typography variant="h5" component="p" sx={{ fontWeight: 700 }}>
              {value}
            </Typography>
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
}
