import { cronJobs } from "convex/server";
import { internal } from "./_generated/api";

const crons = cronJobs();

// Schedule a daily job to run at 11:59 PM UTC (approx end of day)
// Note: In local dev, crons run but might need the scheduler to be running?
// Actually crons are supported in Convex.
crons.daily(
    "generate-daily-report",
    { hourUTC: 23, minuteUTC: 59 },
    internal.cron.generateDailyReport,
);

export default crons;

import { internalMutation } from "./_generated/server";

export const generateDailyReport = internalMutation({
    args: {},
    handler: async (ctx) => {
        const today = new Date().toISOString().split("T")[0];

        // Calculate total expense for today
        const expenses = await ctx.db
            .query("expenses")
            .withIndex("by_expenseDate", (q) => q.eq("expenseDate", today))
            .collect();

        const totalExpense = expenses
            .filter((e) => e.type === "expense")
            .reduce((sum, e) => sum + e.amount, 0);

        // Initial simple log
        console.log(`Daily Report for ${today}: Total Expense = ${totalExpense}`);

        // Store in dailyReports table
        await ctx.db.insert("dailyReports", {
            date: today,
            totalExpense,
            createdAt: Date.now(),
        });
    },
});
