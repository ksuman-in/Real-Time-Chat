import { treaty } from "@elysiajs/eden";
import type { app } from "../api/[[...slugs]]/route";
export type App = app;
// this require .api to enter /api prefix
export const client = treaty<App>("localhost:3000").api;
