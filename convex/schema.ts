import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  expenses: defineTable({
    title: v.string(),
    amount: v.number(),
    category: v.string(),
    type: v.union(v.literal("income"), v.literal("expense")),
    expenseDate: v.string(), // ISO string
    receiptFileId: v.optional(v.id("_storage")),
    createdAt: v.number(),
  })
    .index("by_expenseDate", ["expenseDate"])
    .index("by_category", ["category"])
    .index("by_type", ["type"])
    .index("by_createdAt", ["createdAt"]),
  dailyReports: defineTable({
    date: v.string(),
    totalExpense: v.number(),
    createdAt: v.number(),
  }),
});
