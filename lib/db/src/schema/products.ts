import { pgTable, serial, text, integer, boolean, numeric, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const productsTable = pgTable("products", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  category: text("category").notNull(), // monofloral | infused | multifloral | sachet
  tagline: text("tagline"),
  description: text("description").notNull(),
  purityScore: integer("purity_score").notNull().default(98),
  floralSource: text("floral_source").notNull(),
  origin: text("origin").notNull(),
  harvestSeason: text("harvest_season"),
  weight: text("weight").notNull(),
  price: numeric("price", { precision: 10, scale: 2 }).notNull(),
  currency: text("currency").notNull().default("INR"),
  inStock: boolean("in_stock").notNull().default(true),
  certifications: jsonb("certifications").$type<string[]>().notNull().default([]),
  benefits: jsonb("benefits").$type<string[]>().notNull().default([]),
  tasteNotes: text("taste_notes"),
  imageUrl: text("image_url"),
});

export const insertProductSchema = createInsertSchema(productsTable).omit({ id: true });
export type InsertProduct = z.infer<typeof insertProductSchema>;
export type Product = typeof productsTable.$inferSelect;
