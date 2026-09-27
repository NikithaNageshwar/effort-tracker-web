// Every Server Action used with useActionState returns this shape -
// keeps every form's error handling (ActionAlert, field-level messages)
// consistent instead of each action inventing its own.
export interface ActionState {
  success: boolean;
  message: string;
  // Field-level messages, keyed by field name - from Zod validation
  // client-side, mirroring the backend's Bean Validation constraints.
  fieldErrors?: Record<string, string[]>;
}

export const initialActionState: ActionState = { success: false, message: "" };
