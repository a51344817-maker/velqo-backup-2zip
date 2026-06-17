import { pgTable, serial, varchar, text, timestamp } from "drizzle-orm/pg-core";

export const messageLogsTable = pgTable("message_logs", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id", { length: 255 }).notNull(),
  platform: varchar("platform", { length: 50 }).notNull(),
  fromNumber: varchar("from_number", { length: 255 }),
  senderName: varchar("sender_name", { length: 255 }),
  message: text("message"),
  reply: text("reply"),
  createdAt: timestamp("created_at").defaultNow(),
});

export type MessageLog = typeof messageLogsTable.$inferSelect;
