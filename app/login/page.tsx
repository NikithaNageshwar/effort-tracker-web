import { Box, Paper, Stack, Typography } from "@mui/material";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import GroupsIcon from "@mui/icons-material/Groups";
import BarChartIcon from "@mui/icons-material/BarChart";
import LoginForm from "./LoginForm";

// Matches theme.ts's PRIMARY/TEAL/dataviz-slot-7 violet and NAVY, so this
// page agrees with the rest of the app's palette rather than inventing new
// colors for one screen.
const NAVY = "#122A4A";
const BLUE = "#2a78d6";
const TEAL = "#1baf7a";
const VIOLET = "#4a3aa7";

export default function LoginPage() {
  return (
    <Box sx={{ minHeight: "100vh", position: "relative", overflowX: "hidden" }}>
      {/* Full-viewport photo, not just a panel behind one side - the card
          and the marketing copy both float on top of the same image. The
          sun sits at ~46%/62% of the source photo. With
          background-size: cover, a percentage background-position always
          renders that same point at that same percentage of the viewport
          regardless of screen size/aspect ratio - so anchoring on the
          sun's own coordinates is what actually guarantees it can never be
          cropped out, on any device. */}
      <Box
        sx={{
          position: "fixed",
          inset: 0,
          backgroundImage: "url(/login-hero.jpg)",
          backgroundSize: "cover",
          backgroundPosition: "46% 62%",
          zIndex: 0,
        }}
      />
      {/* Localized, not global: the sun stays essentially untouched - the
          wash only builds up further right, behind the "Track. Review.
          Understand." copy that actually needs the contrast. On mobile
          that copy is hidden entirely, so the overlay there is close to
          nothing. */}
      <Box
        sx={{
          position: "fixed",
          inset: 0,
          zIndex: 1,
          background: {
            xs: `linear-gradient(180deg, transparent 0%, ${NAVY}22 100%)`,
            md: `linear-gradient(100deg, transparent 0%, transparent 52%, ${NAVY}4d 68%, ${NAVY}e6 88%)`,
          },
        }}
      />

      <Stack
        direction="row"
        spacing={1.5}
        sx={{
          position: "relative",
          zIndex: 2,
          alignItems: "center",
          px: { xs: 3, md: 6 },
          pt: { xs: 3, md: 4 },
        }}
      >
        <Box
          sx={{
            width: 36,
            height: 36,
            borderRadius: "50%",
            border: `2px solid ${NAVY}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            bgcolor: "rgba(255,255,255,0.85)",
          }}
        >
          <AccessTimeIcon sx={{ color: NAVY, fontSize: 20 }} />
        </Box>
        <Typography variant="h6" sx={{ fontWeight: 700, color: NAVY }}>
          Effort Tracker
        </Typography>
      </Stack>

      <Stack
        direction={{ xs: "column", md: "row" }}
        sx={{
          position: "relative",
          zIndex: 2,
          minHeight: { xs: "calc(100vh - 72px)", md: "calc(100vh - 88px)" },
          alignItems: "center",
          justifyContent: { xs: "center", md: "space-between" },
          gap: { xs: 5, md: 4 },
          px: { xs: 3, md: 8 },
          py: { xs: 4, md: 0 },
        }}
      >
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, sm: 4 },
            width: "100%",
            maxWidth: 400,
            borderRadius: 3,
            bgcolor: "#ffffff",
            boxShadow: "0 24px 60px -20px rgba(11,11,11,0.45)",
          }}
        >
          <Typography variant="h4" component="h1" sx={{ fontWeight: 700, mb: 0.5 }}>
            Welcome back
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Sign in to Effort Tracker to record and review your team&apos;s time.
          </Typography>
          <LoginForm />
        </Paper>

        <Box sx={{ display: { xs: "none", md: "block" }, color: "white", maxWidth: 460 }}>
          <Typography variant="h3" sx={{ fontWeight: 700, mb: 2 }}>
            Track. Review.
            <br />
            <Box component="span" sx={{ color: "#86c5f7" }}>
              Understand.
            </Box>
          </Typography>
          <Typography variant="body1" sx={{ opacity: 0.85, mb: 5, maxWidth: 420 }}>
            One place to record effort, agree it as a team, and see exactly where the time went.
          </Typography>

          <Stack spacing={3}>
            <FeatureRow icon={<AccessTimeIcon />} color={BLUE} text="Log time against real projects and tasks" />
            <FeatureRow icon={<GroupsIcon />} color={TEAL} text="Submit, review, and agree a week together" />
            <FeatureRow icon={<BarChartIcon />} color={VIOLET} text="See where effort goes with meaningful analytics" />
          </Stack>
        </Box>
      </Stack>
    </Box>
  );
}

function FeatureRow({ icon, color, text }: { icon: React.ReactNode; color: string; text: string }) {
  return (
    <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
      <Stack
        sx={{
          width: 44,
          height: 44,
          borderRadius: "50%",
          alignItems: "center",
          justifyContent: "center",
          bgcolor: color,
          flexShrink: 0,
        }}
      >
        {icon}
      </Stack>
      <Typography variant="body2" sx={{ opacity: 0.95 }}>
        {text}
      </Typography>
    </Stack>
  );
}
