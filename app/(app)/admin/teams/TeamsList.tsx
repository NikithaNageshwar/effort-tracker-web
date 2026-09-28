"use client";

import { useMemo, useState } from "react";
import { Chip, InputAdornment, Paper, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField, Typography } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import type { PersonResponse, TeamResponse } from "@/lib/api/types";
import EmptyState from "@/components/EmptyState";
import TeamFormDialog from "./TeamFormDialog";
import { AddMemberDialog, RemoveMemberButton } from "./MemberActions";

export default function TeamsList({ teams, activePeople }: { teams: TeamResponse[]; activePeople: PersonResponse[] }) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return teams;
    return teams.filter((t) => t.name.toLowerCase().includes(q) || t.managerFullName.toLowerCase().includes(q));
  }, [teams, query]);

  return (
    <>
      <TextField
        size="small"
        placeholder="Search by team or manager"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        sx={{ maxWidth: 320 }}
        slotProps={{ input: { startAdornment: <InputAdornment position="start"><SearchIcon fontSize="small" /></InputAdornment> } }}
      />

      {filtered.length === 0 ? (
        <Paper variant="outlined">
          <EmptyState title="No matches" description="No team matches that search." />
        </Paper>
      ) : (
        filtered.map((team) => {
          const memberIds = new Set(team.members.map((m) => m.personId));
          const candidates = activePeople.filter((p) => !memberIds.has(p.id));

          return (
            <Paper key={team.id} variant="outlined" sx={{ p: 2 }}>
              <Stack direction="row" sx={{ alignItems: "center", justifyContent: "space-between", mb: 1, flexWrap: "wrap", gap: 1 }}>
                <Stack>
                  <Typography variant="h6">{team.name}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Manager: {team.managerFullName}
                  </Typography>
                </Stack>
                <Stack direction="row" spacing={1}>
                  <AddMemberDialog teamId={team.id} candidates={candidates} />
                  <TeamFormDialog people={activePeople} team={team} />
                </Stack>
              </Stack>

              {team.members.length === 0 ? (
                <EmptyState compact title="No members yet" />
              ) : (
                <TableContainer>
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell>Member</TableCell>
                        <TableCell align="right">Actions</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {team.members.map((m) => (
                        <TableRow key={m.personId} hover>
                          <TableCell>
                            {m.fullName}
                            {m.personId === team.managerPersonId && <Chip size="small" label="Manager" sx={{ ml: 1 }} />}
                          </TableCell>
                          <TableCell align="right">
                            <RemoveMemberButton teamId={team.id} personId={m.personId} fullName={m.fullName} />
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              )}
            </Paper>
          );
        })
      )}
    </>
  );
}
