"use client";

import { useMemo, useState } from "react";
import { Chip, InputAdornment, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
import type { TaskResponse } from "@/lib/api/types";
import EmptyState from "@/components/EmptyState";
import TaskFormDialog from "./TaskFormDialog";

export default function TasksTable({ projectId, tasks }: { projectId: number; tasks: TaskResponse[] }) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return tasks;
    return tasks.filter((t) => t.name.toLowerCase().includes(q));
  }, [tasks, query]);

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
          <EmptyState title="No matches" description="No task matches that search." />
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
                {filtered.map((task) => (
                  <TableRow key={task.id} hover>
                    <TableCell>{task.name}</TableCell>
                    <TableCell>
                      <Chip
                        size="small"
                        label={task.active ? "Active" : "Inactive"}
                        color={task.active ? "success" : "default"}
                        icon={task.active ? <CheckCircleIcon fontSize="small" /> : <CancelIcon fontSize="small" />}
                      />
                    </TableCell>
                    <TableCell align="right">
                      <TaskFormDialog projectId={projectId} task={task} />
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
