import {
  Box,
  Step,
  StepLabel,
  Stepper,
  Stack,
  Typography,
  alpha,
} from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import LockIcon from "@mui/icons-material/Lock";
import ReplayIcon from "@mui/icons-material/Replay";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import type { WeekState } from "@/lib/api/types";
import { SENT_BACK_COLOR } from "./WeekStateChip";

const STEPS = ["Open", "Submitted", "Review", "Agreed"];

// Matches theme.ts's TEAL success color. A plain string, computed once here
// rather than via a `(theme) => alpha(...)` callback in sx: that callback
// form can't cross the Server->Client boundary when this component (no
// "use client") is rendered from a Server Component.
const SUCCESS_TINT = alpha("#1baf7a", 0.08);

// SUBMITTED sits at step index 2 (Open + Submitted both done, currently at
// Review) - there's no distinct backend state for "review," it's implied
// by being submitted. SENT_BACK is a branch off the normal path, not
// further progress, so it's handled separately below rather than mapped
// to an activeStep.
function activeStepFor(state: WeekState): number {
  switch (state) {
    case "OPEN":
      return 0;
    case "SUBMITTED":
      return 2;
    case "SENT_BACK":
      return 1;
    case "AGREED":
      return 3;
  }
}

function StepIcon({ index, state }: { index: number; state: WeekState }) {
  if (state === "SENT_BACK" && index === 1) {
    return <ReplayIcon sx={{ color: SENT_BACK_COLOR }} fontSize="small" />;
  }
  const active = index <= activeStepFor(state);
  if (!active) {
    return <Box sx={{ width: 10, height: 10, borderRadius: "50%", bgcolor: "action.disabledBackground" }} />;
  }
  return <CheckCircleIcon color={state === "AGREED" ? "success" : "primary"} fontSize="small" />;
}

interface StatusBannerProps {
  state: WeekState;
  comment?: string | null;
  // Whether this is the member's own week or a manager reviewing someone
  // else's - only changes copy, never the underlying state logic.
  context?: "self" | "review";
}

const MESSAGES: Record<WeekState, Record<"self" | "review", string>> = {
  OPEN: {
    self: "This week is open — add, edit, or remove entries freely.",
    review: "Not yet submitted.",
  },
  SUBMITTED: {
    self: "Submitted — waiting for your manager to review it.",
    review: "Waiting for your decision.",
  },
  SENT_BACK: {
    self: "Changes requested — correct your entries and submit again.",
    review: "Sent back for correction.",
  },
  AGREED: {
    self: "Week approved and locked. Editing is no longer available.",
    review: "Agreed — closed.",
  },
};

export default function StatusBanner({ state, comment, context = "self" }: StatusBannerProps) {
  return (
    <Stack spacing={2}>
      <Stepper activeStep={activeStepFor(state)} alternativeLabel>
        {STEPS.map((label, index) => (
          <Step key={label} completed={index <= activeStepFor(state) && state !== "SENT_BACK"}>
            <StepLabel icon={<StepIcon index={index} state={state} />}>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

      {state === "SENT_BACK" ? (
        <Box
          sx={{
            p: 2,
            borderRadius: 2,
            border: `1px solid ${SENT_BACK_COLOR}55`,
            bgcolor: `${SENT_BACK_COLOR}14`,
          }}
        >
          <Stack direction="row" spacing={1.5} sx={{ alignItems: "flex-start" }}>
            <WarningAmberIcon sx={{ color: SENT_BACK_COLOR }} />
            <Stack spacing={0.5}>
              <Typography variant="subtitle1" sx={{ fontWeight: 700, color: SENT_BACK_COLOR }}>
                Changes requested
              </Typography>
              {comment && <Typography variant="body2">&ldquo;{comment}&rdquo;</Typography>}
            </Stack>
          </Stack>
        </Box>
      ) : (
        <Stack
          direction="row"
          spacing={1.5}
          sx={{
            alignItems: "center",
            p: 2,
            borderRadius: 2,
            border: "1px solid",
            borderColor: "divider",
            bgcolor: state === "AGREED" ? SUCCESS_TINT : "background.paper",
          }}
        >
          {state === "AGREED" && <LockIcon color="success" fontSize="small" />}
          <Typography variant="body2" color={state === "AGREED" ? "success.dark" : "text.secondary"}>
            {MESSAGES[state][context]}
          </Typography>
        </Stack>
      )}
    </Stack>
  );
}
