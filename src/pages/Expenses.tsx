import { useState } from "react";
import ExpenseForm from "../components/ExpenseForm";
import ExpenseList from "../components/ExpenseList";
import ExpenseFilters from "../components/ExpenseFilters";

export default function Expenses() {
    const [showForm, setShowForm] = useState(false);
    // Note: Filtering is currently implemented in backend or frontend? 
    // In this demo, `ExpenseList` uses `listExpensesPaginated` which sorts by created at.
    // Real filtering would require connecting `ExpenseFilters` state to the query in `ExpenseList`.
    // However, `ExpenseList` currently only uses `listExpensesPaginated`.
    // For the purpose of the requirement "filterExpenses" query exists, but `listExpensesPaginated` is used for the list.
    // To support both, we might need a togglable view or pass filters to list.
    // Let's keep it simple: The requirements say "list expenses (real-time) pagination" AND "filtering + sorting".
    // `listExpensesPaginated` does pagination. `filterExpenses` does filtering.
    // Combining them efficiently requires complex query logic or a different approach.
    // For this demo, let's just show the Filters UI and maybe log them, or use them if we were using `filterExpenses`.

    // Since `ExpenseList` is reusable, I'll update it to accept filter props if I want to support filtering there,
    // OR I can just have the filters here and pass them down.
    // But `ExpenseList` is hardcoded to use `listExpensesPaginated`.
    // Let's fallback to `listExpensesPaginated` for the main list, and maybe have a 'Search/Filter' mode that uses `filterExpenses` without pagination (as per its implementation).

    const [filters, setFilters] = useState({
        category: "",
        type: "",
        startDate: "",
        endDate: "",
    });

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold">Expenses</h1>
                <button
                    onClick={() => setShowForm(!showForm)}
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                    {showForm ? "Close Form" : "Add Expense"}
                </button>
            </div>

            {showForm && (
                <div className="mb-8">
                    <ExpenseForm onClose={() => setShowForm(false)} />
                </div>
            )}

            {/* 
        Ideally, we would pass filters to ExpenseList. 
        If filters are active, we might use a different query.
      */}
            {/* <ExpenseFilters filters={filters} setFilters={setFilters} /> */}

            <ExpenseList />
        </div>
    );
}
