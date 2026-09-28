"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import {
  AppBar,
  Avatar,
  Box,
  Button,
  Divider,
  Drawer,
  IconButton,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
  Stack,
  Toolbar,
  Typography,
} from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import GroupsIcon from "@mui/icons-material/Groups";
import BarChartIcon from "@mui/icons-material/BarChart";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import MenuIcon from "@mui/icons-material/Menu";
import LogoutIcon from "@mui/icons-material/Logout";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import PersonIcon from "@mui/icons-material/Person";
import FolderIcon from "@mui/icons-material/Folder";
import GroupIcon from "@mui/icons-material/Group";
import AssignmentIcon from "@mui/icons-material/Assignment";
import { logout } from "@/lib/actions/auth";

interface NavBarProps {
  user: { email: string; role: "ADMIN" | "MEMBER" } | null;
}

const NAV_ITEMS = [
  { href: "/", label: "Dashboard", icon: DashboardIcon },
  { href: "/timesheet", label: "Timesheet", icon: AccessTimeIcon },
  { href: "/team", label: "Team", icon: GroupsIcon },
  { href: "/reports", label: "Reports", icon: BarChartIcon },
];

const ADMIN_ITEMS = [
  { href: "/admin/people", label: "People", icon: PersonIcon },
  { href: "/admin/projects", label: "Projects", icon: FolderIcon },
  { href: "/admin/teams", label: "Teams", icon: GroupIcon },
];

export default function NavBar({ user }: NavBarProps) {
  const pathname = usePathname();
  const [adminAnchor, setAdminAnchor] = useState<HTMLElement | null>(null);
  const [userAnchor, setUserAnchor] = useState<HTMLElement | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const initial = user?.email?.[0]?.toUpperCase() ?? "?";

  return (
    <AppBar position="static">
      <Toolbar sx={{ gap: 0.5 }}>
        <IconButton
          color="inherit"
          edge="start"
          onClick={() => setDrawerOpen(true)}
          sx={{ display: { xs: "inline-flex", md: "none" }, mr: 1 }}
        >
          <MenuIcon />
        </IconButton>

        <AssignmentIcon sx={{ mr: 1, display: { xs: "none", sm: "block" } }} />
        <Typography variant="h6" component="span" sx={{ fontWeight: 700, mr: 3 }}>
          Effort Tracker
        </Typography>

        <Stack direction="row" spacing={0.5} sx={{ flexGrow: 1, display: { xs: "none", md: "flex" } }}>
          {NAV_ITEMS.map((item) => (
            <Button
              key={item.href}
              href={item.href}
              color="inherit"
              startIcon={<item.icon fontSize="small" />}
              sx={{
                bgcolor: isActive(item.href) ? "rgba(255,255,255,0.12)" : "transparent",
                fontWeight: isActive(item.href) ? 700 : 500,
              }}
            >
              {item.label}
            </Button>
          ))}

          {user?.role === "ADMIN" && (
            <>
              <Button
                color="inherit"
                startIcon={<AdminPanelSettingsIcon fontSize="small" />}
                endIcon={<ExpandMoreIcon fontSize="small" />}
                onClick={(e) => setAdminAnchor(e.currentTarget)}
                sx={{
                  bgcolor: pathname.startsWith("/admin") ? "rgba(255,255,255,0.12)" : "transparent",
                  fontWeight: pathname.startsWith("/admin") ? 700 : 500,
                }}
              >
                Administration
              </Button>
              <Menu anchorEl={adminAnchor} open={Boolean(adminAnchor)} onClose={() => setAdminAnchor(null)}>
                {ADMIN_ITEMS.map((item) => (
                  <MenuItem key={item.href} component="a" href={item.href} onClick={() => setAdminAnchor(null)}>
                    <ListItemIcon>
                      <item.icon fontSize="small" />
                    </ListItemIcon>
                    <ListItemText>{item.label}</ListItemText>
                  </MenuItem>
                ))}
              </Menu>
            </>
          )}
        </Stack>

        <Box sx={{ flexGrow: 1, display: { xs: "flex", md: "none" } }} />

        <IconButton onClick={(e) => setUserAnchor(e.currentTarget)} sx={{ ml: 1 }}>
          <Avatar sx={{ width: 32, height: 32, bgcolor: "primary.main", fontSize: 14 }}>{initial}</Avatar>
        </IconButton>
        <Menu anchorEl={userAnchor} open={Boolean(userAnchor)} onClose={() => setUserAnchor(null)}>
          <Box sx={{ px: 2, py: 1 }}>
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              {user?.email}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {user?.role}
            </Typography>
          </Box>
          <Divider />
          <Box component="form" action={logout} sx={{ px: 1, py: 0.5 }}>
            <Button
              type="submit"
              fullWidth
              color="inherit"
              startIcon={<LogoutIcon fontSize="small" />}
              sx={{ justifyContent: "flex-start", px: 1, py: 1 }}
            >
              Sign out
            </Button>
          </Box>
        </Menu>
      </Toolbar>

      <Drawer open={drawerOpen} onClose={() => setDrawerOpen(false)}>
        <Box sx={{ width: 260, pt: 2 }} role="presentation" onClick={() => setDrawerOpen(false)}>
          <Typography variant="subtitle1" sx={{ px: 2, pb: 1, fontWeight: 700 }}>
            Effort Tracker
          </Typography>
          <Divider sx={{ mb: 1 }} />
          <Stack sx={{ px: 1 }}>
            {NAV_ITEMS.map((item) => (
              <Button
                key={item.href}
                href={item.href}
                startIcon={<item.icon fontSize="small" />}
                sx={{ justifyContent: "flex-start", px: 2, py: 1 }}
              >
                {item.label}
              </Button>
            ))}
            {user?.role === "ADMIN" && (
              <>
                <Divider sx={{ my: 1 }} />
                {ADMIN_ITEMS.map((item) => (
                  <Button
                    key={item.href}
                    href={item.href}
                    startIcon={<item.icon fontSize="small" />}
                    sx={{ justifyContent: "flex-start", px: 2, py: 1 }}
                  >
                    {item.label}
                  </Button>
                ))}
              </>
            )}
          </Stack>
        </Box>
      </Drawer>
    </AppBar>
  );
}
