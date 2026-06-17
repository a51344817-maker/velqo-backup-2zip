import { pgTable, serial, integer, varchar, text, decimal, boolean, timestamp } from "drizzle-orm/pg-core";

export const productsTable = pgTable("products", {
  id:          serial("id").primaryKey(),
  userId:      integer("user_id"),
  name:        varchar("name", { length: 255 }),
  nameBn:      varchar("name_bn", { length: 255 }),
  price:       decimal("price", { precision: 10, scale: 2 }),
  colors:      text("colors"),
  sizes:       text("sizes"),
  stock:       integer("stock").default(0),
  category:    varchar("category", { length: 100 }),
  description: text("description"),
  imageUrl:    text("image_url"),
  isActive:    boolean("is_active").default(true),
  createdAt:   timestamp("created_at").defaultNow(),
});

export type Product = typeof productsTable.$inferSelect;
export type NewProduct = typeof productsTable.$inferInsert;
