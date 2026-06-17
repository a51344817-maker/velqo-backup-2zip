import { pgTable, serial, varchar, text, boolean, timestamp } from "drizzle-orm/pg-core";

export const autoReplyRulesTable = pgTable("auto_reply_rules", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id", { length: 255 }).notNull(),
  platform: varchar("platform", { length: 50 }).notNull(),
  keyword: varchar("keyword", { length: 255 }).notNull(),
  reply: text("reply").notNull(),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

export type AutoReplyRule = typeof autoReplyRulesTable.$inferSelect;
