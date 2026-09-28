"use client";

import { useMemo, useState } from "react";
import { Button, Chip, InputAdornment, Paper, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
import type { ProjectResponse } from "@/lib/api/types";
import EmptyState from "@/components/EmptyState";
import ProjectFormDialog from "./ProjectFormDialog";

export default function ProjectsTable({ projects }: { projects: ProjectResponse[] }) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return projects;
    return projects.filter((p) => p.name.toLowerCase().includes(q));
  }, [projects, query]);

  return (
    <>
      <TextField
        size="small"
        placeholder="Search by name"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        sx={{ maxWidth: 320 }}
        slotProps={{ input: { startAdornment: <InputAdornment position="start"><SearchIcon fontSize="small" /></InputAdornment> } }}
      />

      <Paper variant="outlined">
        {filtered.length === 0 ? (
          <EmptyState title="No matches" description="No project matches that search." />
        ) : (
          <TableContainer>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell>Name</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell align="right">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filtered.map((project) => (
                  <TableRow key={project.id} hover>
                    <TableCell>{project.name}</TableCell>
                    <TableCell>
                      <Chip
                        size="small"
                        label={project.active ? "Active" : "Inactive"}
                        color={project.active ? "success" : "default"}
                        icon={project.active ? <CheckCircleIcon fontSize="small" /> : <CancelIcon fontSize="small" />}
                      />
                    </TableCell>
                    <TableCell align="right">
                      <Stack direction="row" spacing={1} sx={{ justifyContent: "flex-end" }}>
                        <Button size="small" href={`/admin/projects/${project.id}/tasks`}>
                          Tasks
                        </Button>
                        <ProjectFormDialog project={project} />
                      </Stack>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Paper>
    </>
  );
}
