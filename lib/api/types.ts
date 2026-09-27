// Mirrors the backend's response DTOs field-for-field. If a backend DTO
// changes shape, update the matching type here.

export interface ProjectResponse {
  id: number;
  name: string;
  active: boolean;
}

export interface TaskResponse {
  id: number;
  projectId: number;
  name: string;
  active: boolean;
}

export type WorkState = "IN_PROGRESS" | "FINISHED";

export interface TimeEntryResponse {
  id: number;
  entryDate: string;
  projectId: number;
  projectName: string;
  taskId: number;
  taskName: string;
  hours: number;
  description: string;
  workState: WorkState;
}

export type WeekState = "OPEN" | "SUBMITTED" | "SENT_BACK" | "AGREED";

export interface DayView {
  date: string;
  entries: TimeEntryResponse[];
  totalHours: number;
}

export interface WeekViewResponse {
  weekStart: string;
  weekEnd: string;
  days: DayView[];
  totalHours: number;
  state: WeekState;
  comment: string | null;
}

// A project with its tasks embedded - fetched once server-side and handed
// to the entry form, so selecting a project in the browser doesn't need
// its own network round trip (no client-side data-fetching library, per
// the stack's own rule).
export interface ProjectWithTasks extends ProjectResponse {
  tasks: TaskResponse[];
}

export interface TeamMemberSummary {
  personId: number;
  fullName: string;
}

export interface TeamResponse {
  id: number;
  name: string;
  managerPersonId: number;
  managerFullName: string;
  members: TeamMemberSummary[];
}

export interface TeamWeekStatusResponse {
  personId: number;
  fullName: string;
  state: WeekState;
  submittedAt: string | null;
}

export interface PersonResponse {
  id: number;
  fullName: string;
  email: string;
  role: "ADMIN" | "MEMBER";
  active: boolean;
  teamId: number | null;
}

export interface PersonTotal {
  personId: number;
  fullName: string;
  totalHours: number;
}

export interface ProjectTotal {
  projectId: number;
  projectName: string;
  totalHours: number;
}

export interface WeekTotal {
  weekStart: string;
  totalHours: number;
}

export interface ReportResponse {
  from: string;
  to: string;
  totalHours: number;
  byPerson: PersonTotal[];
  byProject: ProjectTotal[];
  byWeek: WeekTotal[];
}
