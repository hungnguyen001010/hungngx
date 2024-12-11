import { ProblemDetails } from "./prolem-details";

export interface ApiErrorResponse extends ProblemDetails {
  error: number;
  success: false;
  message: string;
}
