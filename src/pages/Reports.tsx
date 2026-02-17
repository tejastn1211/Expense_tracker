import { useState } from "react";
import { useAction } from "convex/react";
import { api } from "../../convex/_generated/api";

export default function Reports() {
    const [month, setMonth] = useState(new Date().toISOString().slice(0, 7));
    const exportReport = useAction(api.reports.exportMonthlyReportCSV);
    const [isExporting, setIsExporting] = useState(false);

    const handleExport = async () => {
        setIsExporting(true);
        try {
            const csvData = await exportReport({ month });

            // Create a blob and download
            const blob = new Blob([csvData], { type: "text/csv" });
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = `expense_report_${month}.csv`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error("Export failed", error);
            alert("Failed to export report.");
        } finally {
            setIsExporting(false);
        }
    };

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">Reports</h1>

            <div className="bg-white p-6 rounded shadow max-w-md">
                <h2 className="text-xl font-bold mb-4">Export Monthly Report</h2>

                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Select Month</label>
                        <input
                            type="month"
                            value={month}
                            onChange={(e) => setMonth(e.target.value)}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2"
                        />
                    </div>

                    <button
                        onClick={handleExport}
                        disabled={isExporting}
                        className="w-full bg-green-600 text-white py-2 px-4 rounded hover:bg-green-700 disabled:opacity-50"
                    >
                        {isExporting ? "Generating CSV..." : "Download CSV Report"}
                    </button>
                </div>
            </div>
        </div>
    );
}
