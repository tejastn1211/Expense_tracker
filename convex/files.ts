import { v } from "convex/values";
import { mutation } from "./_generated/server";

// Mutation: Generate a short-lived upload URL for the frontend
export const generateUploadUrl = mutation({
    args: {},
    handler: async (ctx) => {
        return await ctx.storage.generateUploadUrl();
    },
});

// Mutation: Link an uploaded receipt file ID to an expense document
export const saveReceiptToExpense = mutation({
    args: {
        expenseId: v.id("expenses"),
        storageId: v.id("_storage"),
    },
    handler: async (ctx, args) => {
        // Check if the expense exists
        const expense = await ctx.db.get(args.expenseId);
        if (!expense) {
            throw new Error("Expense not found");
        }

        // Update the expense with the new receipt file ID
        await ctx.db.patch(args.expenseId, {
            receiptFileId: args.storageId,
        });

        return { success: true };
    },
});
