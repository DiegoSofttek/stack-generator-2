import { createAuth } from "@stack-generator-2/auth";
import { createPrismaClient } from "@stack-generator-2/db";

import { ENV } from "./env.server";

export const db = createPrismaClient(ENV);
export const auth = createAuth(ENV, db);
