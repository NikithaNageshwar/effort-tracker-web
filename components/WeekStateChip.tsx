import { Chip, type ChipProps } from "@mui/material";
import RadioButtonUncheckedIcon from "@mui/icons-material/RadioButtonUnchecked";
import ScheduleIcon from "@mui/icons-material/Schedule";
import ReplayIcon from "@mui/icons-material/Replay";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import type { WeekState } from "@/lib/api/types";

// The single source of truth for WeekState -> label/color/icon. Previously
// this exact mapping was hand-duplicated (with slightly different copy
// each time) in timesheet/page.tsx, team/page.tsx, and
// team/[teamId]/[personId]/page.tsx.
//
// Sent-back gets its own color (not the generic MUI "error" red) - it
// means "needs correction," not "something broke." Status is never
// color-alone: every chip carries an icon and a label too.
export const SENT_BACK_COLOR = "#ec835a";

interface WeekStateMeta {
  label: string;
  color: ChipProps["color"];
  icon: React.ReactElement;
  // Only SENT_BACK doesn't map to a standard MUI chip color - it gets a
  // literal sx override instead.
  sx?: ChipProps["sx"];
}

const STATE_META: Record<WeekState, WeekStateMeta> = {
  OPEN: { label: "Open", color: "default", icon: <RadioButtonUncheckedIcon fontSize="small" /> },
  SUBMITTED: { label: "Submitted", color: "primary", icon: <ScheduleIcon fontSize="small" /> },
  SENT_BACK: {
    label: "Sent back",
    color: "default",
    icon: <ReplayIcon fontSize="small" />,
    sx: { bgcolor: `${SENT_BACK_COLOR}1f`, color: SENT_BACK_COLOR, "& .MuiChip-icon": { color: SENT_BACK_COLOR } },
  },
  AGREED: { label: "Agreed", color: "success", icon: <CheckCircleIcon fontSize="small" /> },
};

export function weekStateMeta(state: WeekState): WeekStateMeta {
  return STATE_META[state];
}

export default function WeekStateChip({ state, size = "small" }: { state: WeekState; size?: ChipProps["size"] }) {
  const meta = STATE_META[state];
  return <Chip size={size} label={meta.label} color={meta.color} icon={meta.icon} sx={meta.sx} />;
}
