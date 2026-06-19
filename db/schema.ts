import { integer, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export const accounts = pgTable("accounts", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  plan: text("plan").notNull().default("free"),
  seatCount: integer("seat_count").notNull().default(1),
  createdAt: timestamp("created_at").notNull().defaultNow()
});
