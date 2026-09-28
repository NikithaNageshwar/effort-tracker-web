"use client";

import { useMemo, useState } from "react";
import { Chip, InputAdornment, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
import type { PersonResponse } from "@/lib/api/types";
import EmptyState from "@/components/EmptyState";
import PersonFormDialog from "./PersonFormDialog";

export default function PeopleTable({ people }: { people: PersonResponse[] }) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return people;
    return people.filter((p) => p.fullName.toLowerCase().includes(q) || p.email.toLowerCase().includes(q));
  }, [people, query]);

  return (
    <>
      <TextField
        size="small"
        placeholder="Search by name or email"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        sx={{ maxWidth: 320 }}
        slotProps={{ input: { startAdornment: <InputAdornment position="start"><SearchIcon fontSize="small" /></InputAdornment> } }}
      />

      <Paper variant="outlined">
        {filtered.length === 0 ? (
          <EmptyState title="No matches" description="No one matches that search." />
        ) : (
          <TableContainer>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell>Name</TableCell>
                  <TableCell>Email</TableCell>
                  <TableCell>Role</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell align="right">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filtered.map((person) => (
                  <TableRow key={person.id} hover>
                    <TableCell>{person.fullName}</TableCell>
                    <TableCell>{person.email}</TableCell>
                    <TableCell>{person.role}</TableCell>
                    <TableCell>
                      <Chip
                        size="small"
                        label={person.active ? "Active" : "Inactive"}
                        color={person.active ? "success" : "default"}
                        icon={person.active ? <CheckCircleIcon fontSize="small" /> : <CancelIcon fontSize="small" />}
                      />
                    </TableCell>
                    <TableCell align="right">
                      <PersonFormDialog person={person} />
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
