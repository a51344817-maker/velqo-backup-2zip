import { pgTable, serial, varchar, text, timestamp } from "drizzle-orm/pg-core";

export const facebookAccountsTable = pgTable("facebook_accounts", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id", { length: 255 }).unique().notNull(),
  pageId: varchar("page_id", { length: 255 }),
  accessToken: text("access_token"),
  pageName: varchar("page_name", { length: 255 }),
  connectedAt: timestamp("connected_at").defaultNow(),
});

export type FacebookAccount = typeof facebookAccountsTable.$inferSelect;
