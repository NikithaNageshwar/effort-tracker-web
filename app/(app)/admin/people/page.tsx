import { Stack } from "@mui/material";
import { getPeople } from "@/lib/api/people";
import PageHeader from "@/components/PageHeader";
import PersonFormDialog from "./PersonFormDialog";
import PeopleTable from "./PeopleTable";

export default async function AdminPeoplePage() {
  const people = await getPeople();

  return (
    <Stack spacing={2}>
      <PageHeader title="People" description="Create, rename, deactivate people, assign roles." actions={<PersonFormDialog />} />
      <PeopleTable people={people} />
    </Stack>
  );
}
