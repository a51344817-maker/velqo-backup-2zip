import { pgTable, serial, varchar, text, timestamp } from "drizzle-orm/pg-core";

export const instagramAccountsTable = pgTable("instagram_accounts", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id", { length: 255 }).unique().notNull(),
  accountId: varchar("account_id", { length: 255 }),
  accessToken: text("access_token"),
  username: varchar("username", { length: 255 }),
  connectedAt: timestamp("connected_at").defaultNow(),
});

export type InstagramAccount = typeof instagramAccountsTable.$inferSelect;
