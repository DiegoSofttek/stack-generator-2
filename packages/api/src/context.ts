import type { Session } from "@stack-generator-2/auth";
import type { Database } from "@stack-generator-2/db";

export type Context = {
  session: Session | null;
  db: Database;
};
