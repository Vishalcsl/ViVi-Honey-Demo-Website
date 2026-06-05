import { pgTable, serial, text, integer, numeric, jsonb, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const batchesTable = pgTable("batches", {
  id: serial("id").primaryKey(),
  batchNumber: text("batch_number").notNull().unique(),
  productName: text("product_name").notNull(),
  origin: text("origin").notNull(),
  harvestSeason: text("harvest_season").notNull(),
  floralSource: text("floral_source").notNull(),
  purityScore: integer("purity_score").notNull(),
  moistureLevel: numeric("moisture_level", { precision: 5, scale: 2 }).notNull(),
  certifications: jsonb("certifications").$type<string[]>().notNull().default([]),
  labReport: text("lab_report"),
  verifiedAt: timestamp("verified_at").defaultNow(),
});

export const insertBatchSchema = createInsertSchema(batchesTable).omit({ id: true });
export type InsertBatch = z.infer<typeof insertBatchSchema>;
export type Batch = typeof batchesTable.$inferSelect;
