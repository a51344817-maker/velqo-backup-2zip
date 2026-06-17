import { pgTable, serial, integer, varchar, text, decimal, timestamp } from "drizzle-orm/pg-core";

export const aiOrdersTable = pgTable("ai_orders", {
  id:               serial("id").primaryKey(),
  userId:           integer("user_id"),
  platform:         varchar("platform", { length: 50 }),
  customerName:     varchar("customer_name", { length: 255 }),
  customerPhone:    varchar("customer_phone", { length: 20 }),
  customerAddress:  text("customer_address"),
  productName:      varchar("product_name", { length: 255 }),
  quantity:         integer("quantity"),
  totalPrice:       decimal("total_price", { precision: 10, scale: 2 }),
  status:           varchar("status", { length: 50 }).default("pending"),
  conversationId:   text("conversation_id"),
  createdAt:        timestamp("created_at").defaultNow(),
});

export type AiOrder = typeof aiOrdersTable.$inferSelect;
export type NewAiOrder = typeof aiOrdersTable.$inferInsert;
