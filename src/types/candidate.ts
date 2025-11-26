export type Stage =
  | "applied"
  | "screen-call"
  | "coding-test"
  | "first-interview"
  | "second-interview"
  | "final"
  | "hired";

export interface Candidate {
  id: string;
  name: string;
  phone?: string;
  stage: Stage;
  detailUrl: string;
}
