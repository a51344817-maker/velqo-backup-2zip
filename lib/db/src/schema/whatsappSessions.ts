import { pgTable, serial, varchar, timestamp } from "drizzle-orm/pg-core";

export const whatsappSessionsTable = pgTable("whatsapp_sessions", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id", { length: 255 }).unique().notNull(),
  phoneNumber: varchar("phone_number", { length: 50 }),
  status: varchar("status", { length: 50 }).default("disconnected"),
  connectedAt: timestamp("connected_at"),
  createdAt: timestamp("created_at").defaultNow(),
});

export type WhatsappSession = typeof whatsappSessionsTable.$inferSelect;
