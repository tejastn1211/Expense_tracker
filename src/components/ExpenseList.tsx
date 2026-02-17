import { usePaginatedQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { formatCurrency, formatDate } from "../utils/format";
import LoadingSkeleton from "./LoadingSkeleton";
import UploadReceipt from "./UploadReceipt";

export default function ExpenseList() {
    const { results, status, loadMore, isLoading } = usePaginatedQuery(
        api.expenses.listExpensesPaginated,
        {},
        { initialNumItems: 5 }
    );

    const deleteExpense = useMutation(api.expenses.deleteExpense);

    if (status === "LoadingFirstPage") {
        return <LoadingSkeleton />;
    }

    return (
        <div className="space-y-4">
            <h2 className="text-xl font-bold">Recent Transactions</h2>
            {results.length === 0 ? (
                <p className="text-gray-500">No expenses found.</p>
            ) : (
                <div className="space-y-4">
                    {results.map((expense) => (
                        <div
                            key={expense._id}
                            className="bg-white p-4 rounded shadow flex justify-between items-center"
                        >
                            <div className="flex-1">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h3 className="font-bold">{expense.title}</h3>
                                        <p className="text-sm text-gray-500">
                                            {formatDate(expense.expenseDate)} • {expense.category}
                                        </p>
                                    </div>
                                    <div className={`font-bold ${expense.type === "income" ? "text-green-600" : "text-red-600"}`}>
                                        {expense.type === "income" ? "+" : "-"} {formatCurrency(expense.amount)}
                                    </div>
                                </div>

                                <div className="mt-2 flex items-center gap-4">
                                    <UploadReceipt expenseId={expense._id} existingReceiptId={expense.receiptFileId} />

                                    <button
                                        onClick={() => deleteExpense({ id: expense._id })}
                                        className="text-red-500 text-sm hover:underline"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {status === "CanLoadMore" && (
                <button
                    onClick={() => loadMore(5)}
                    className="w-full py-2 text-blue-600 border border-blue-600 rounded hover:bg-blue-50"
                >
                    Load More
                </button>
            )}
        </div>
    );
}
