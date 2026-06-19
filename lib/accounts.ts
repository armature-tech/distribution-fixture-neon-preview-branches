import { db } from "./db";
import { accounts } from "../db/schema";

export async function listAccounts() {
  return db.select().from(accounts).limit(25);
}
