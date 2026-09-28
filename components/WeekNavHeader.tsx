import { Button, Chip, Stack } from "@mui/material";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { addDays, formatWeekLabel } from "@/lib/dates";

interface WeekNavHeaderProps {
  weekStart: string;
  weekEnd: string;
  // The base path to navigate within, e.g. "/timesheet" or "/team" -
  // preserves any other existing query params the caller passes through.
  basePath: string;
  extraParams?: Record<string, string>;
}

// The Previous/label/Next week navigator - previously duplicated verbatim
// in timesheet/page.tsx and team/page.tsx.
export default function WeekNavHeader({ weekStart, weekEnd, basePath, extraParams }: WeekNavHeaderProps) {
  const params = new URLSearchParams(extraParams);

  const prevParams = new URLSearchParams(params);
  prevParams.set("weekStart", addDays(weekStart, -7));

  const nextParams = new URLSearchParams(params);
  nextParams.set("weekStart", addDays(weekStart, 7));

  return (
    <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
      <Button size="small" startIcon={<ChevronLeftIcon />} href={`${basePath}?${prevParams.toString()}`}>
        Previous
      </Button>
      <Chip label={formatWeekLabel(weekStart, weekEnd)} variant="outlined" />
      <Button size="small" endIcon={<ChevronRightIcon />} href={`${basePath}?${nextParams.toString()}`}>
        Next
      </Button>
    </Stack>
  );
}
