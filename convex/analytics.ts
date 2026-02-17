import { v } from "convex/values";
import { query } from "./_generated/server";

// Query: Get totals (income, expense, savings) for a specific month
export const getMonthlyTotals = query({
    args: { month: v.string() }, // Format: "YYYY-MM"
    handler: async (ctx, args) => {
        const expenses = await ctx.db
            .query("expenses")
            .withIndex("by_expenseDate")
            .filter((q) =>
                q.and(
                    q.gte(q.field("expenseDate"), `${args.month}-01`),
                    q.lt(q.field("expenseDate"), `${args.month}-32`) // Simple upper bound
                )
            )
            .collect();

        let totalIncome = 0;
        let totalExpense = 0;

        for (const expense of expenses) {
            if (expense.type === "income") {
                totalIncome += expense.amount;
            } else {
                totalExpense += expense.amount;
            }
        }

        return {
            totalIncome,
            totalExpense,
            savings: totalIncome - totalExpense,
        };
    },
});

// Query: Get spending trends for the last N months
export const getSpendingTrends = query({
    args: { lastNMonths: v.number() },
    handler: async (ctx, args) => {
        const today = new Date();
        const trends = [];

        // Loop backwards for N months
        for (let i = 0; i < args.lastNMonths; i++) {
            const d = new Date(today.getFullYear(), today.getMonth() - i, 1);
            const year = d.getFullYear();
            const month = String(d.getMonth() + 1).padStart(2, "0");
            const monthStr = `${year}-${month}`;

            // This query inside a loop is okay for small N (e.g., 6 or 12),
            // but ideally we'd aggregation in one go or use a dedicated analytics table.
            // For this demo, let's keep it simple.
            const expenses = await ctx.db
                .query("expenses")
                .withIndex("by_expenseDate")
                .filter((q) =>
                    q.and(
                        q.gte(q.field("expenseDate"), `${monthStr}-01`),
                        q.lt(q.field("expenseDate"), `${monthStr}-32`)
                    )
                )
                .collect();

            const totalExpense = expenses
                .filter((e) => e.type === "expense")
                .reduce((sum, e) => sum + e.amount, 0);

            trends.push({
                month: monthStr,
                totalExpense,
            });
        }

        return trends.reverse();
    },
});
