import { v } from "convex/values";
import { action } from "./_generated/server";
import { api } from "./_generated/api";
import { Doc } from "./_generated/dataModel";

// Action: Export monthly report as CSV string
export const exportMonthlyReportCSV = action({
    args: { month: v.string() }, // Format: "YYYY-MM"
    handler: async (ctx, args): Promise<string> => {
        // Search using the filterExpenses query
        const startDate = `${args.month}-01`;
        const endDate = `${args.month}-32`; // Simple end of month

        const expenses: Doc<"expenses">[] = await ctx.runQuery(api.expenses.filterExpenses, {
            startDate,
            endDate,
        });

        // Generate CSV
        const header = ["Date", "Title", "Category", "Type", "Amount", "Receipt"].join(",");
        const rows = expenses.map((e) => {
            const receipt = e.receiptFileId ? "Yes" : "No";
            return [
                e.expenseDate,
                `"${e.title.replace(/"/g, '""')}"`, // Escape quotes
                e.category,
                e.type,
                e.amount,
                receipt,
            ].join(",");
        });

        return [header, ...rows].join("\n");
    },
});
