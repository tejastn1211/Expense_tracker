import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { paginationOptsValidator } from "convex/server";

// Mutation: Add a new expense
export const addExpense = mutation({
    args: {
        title: v.string(),
        amount: v.number(),
        category: v.string(),
        type: v.union(v.literal("income"), v.literal("expense")),
        expenseDate: v.string(), // ISO date string
        receiptFileId: v.optional(v.id("_storage")),
    },
    handler: async (ctx, args) => {
        const expenseId = await ctx.db.insert("expenses", {
            ...args,
            createdAt: Date.now(),
        });
        return expenseId;
    },
});

// Mutation: Delete an expense
export const deleteExpense = mutation({
    args: { id: v.id("expenses") },
    handler: async (ctx, args) => {
        await ctx.db.delete(args.id);
    },
});

// Query: List expenses with pagination (sorted by createdAt desc)
export const listExpensesPaginated = query({
    args: { paginationOpts: paginationOptsValidator },
    handler: async (ctx, args) => {
        return await ctx.db
            .query("expenses")
            .withIndex("by_createdAt")
            .order("desc")
            .paginate(args.paginationOpts);
    },
});

// Query: Filter expenses by category, type, and date range
export const filterExpenses = query({
    args: {
        category: v.optional(v.string()),
        type: v.optional(v.union(v.literal("income"), v.literal("expense"))),
        startDate: v.optional(v.string()),
        endDate: v.optional(v.string()),
    },
    handler: async (ctx, args) => {
        let q = ctx.db.query("expenses");

        // Note: Creating a perfect compound index for all combinations is complex.
        // For simplicity in this demo, we'll do some filtering in memory if needed,
        // or use the most relevant index.
        // However, Convex database queries are powerful.

        // We can use the 'by_expenseDate' index if dates are provided, or 'by_createdAt'.
        // Let's stick to a simple approach: fetch all and filter in JS for flexibility in this demo,
        // or use conditional logic to pick the best index.
        // Since the requirements say "supports sorting by createdAt", let's use that index.

        // Efficient way:
        // If we had specific indexes for each filter combination, we'd use them.
        // For now, we will use withIndex("by_createdAt") and filter.

        const expenses = await q.withIndex("by_createdAt").order("desc").collect();

        return expenses.filter((expense) => {
            if (args.category && expense.category !== args.category) return false;
            if (args.type && expense.type !== args.type) return false;
            if (args.startDate && expense.expenseDate < args.startDate) return false;
            if (args.endDate && expense.expenseDate > args.endDate) return false;
            return true;
        });
    },
});
