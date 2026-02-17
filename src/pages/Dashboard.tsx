import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { formatCurrency } from "../utils/format";
import LoadingSkeleton from "../components/LoadingSkeleton";

export default function Dashboard() {
    const currentMonth = new Date().toISOString().slice(0, 7); // YYYY-MM
    const totals = useQuery(api.analytics.getMonthlyTotals, { month: currentMonth });
    const trends = useQuery(api.analytics.getSpendingTrends, { lastNMonths: 6 });

    if (!totals || !trends) {
        return <LoadingSkeleton />;
    }

    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold">Dashboard</h1>

            {/* Monthly Totals */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded shadow border-l-4 border-green-500">
                    <h3 className="text-gray-500 font-medium">Income ({currentMonth})</h3>
                    <p className="text-2xl font-bold text-green-600">{formatCurrency(totals.totalIncome)}</p>
                </div>
                <div className="bg-white p-6 rounded shadow border-l-4 border-red-500">
                    <h3 className="text-gray-500 font-medium">Expenses ({currentMonth})</h3>
                    <p className="text-2xl font-bold text-red-600">{formatCurrency(totals.totalExpense)}</p>
                </div>
                <div className="bg-white p-6 rounded shadow border-l-4 border-blue-500">
                    <h3 className="text-gray-500 font-medium">Savings ({currentMonth})</h3>
                    <p className={`text-2xl font-bold ${totals.savings >= 0 ? "text-blue-600" : "text-red-500"}`}>
                        {formatCurrency(totals.savings)}
                    </p>
                </div>
            </div>

            {/* Spending Trends */}
            <div className="bg-white p-6 rounded shadow">
                <h2 className="text-xl font-bold mb-4">Spending Trends (Last 6 Months)</h2>
                <div className="h-64 flex items-end gap-4">
                    {trends.map((trend) => {
                        // Find max for scaling (simple)
                        const maxExpense = Math.max(...trends.map(t => t.totalExpense), 1);
                        const heightPercent = (trend.totalExpense / maxExpense) * 100;

                        return (
                            <div key={trend.month} className="flex-1 flex flex-col items-center group">
                                <div className="relative w-full bg-gray-100 rounded-t h-full flex items-end overflow-hidden">
                                    <div
                                        className="w-full bg-blue-500 transition-all duration-500"
                                        style={{ height: `${heightPercent}%` }}
                                    ></div>
                                </div>
                                <div className="mt-2 text-xs text-gray-600">{trend.month}</div>
                                <div className="text-xs font-bold">{formatCurrency(trend.totalExpense)}</div>
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>
    );
}
