import { CATEGORIES, TYPES } from "../utils/constants";

type FilterProps = {
    filters: {
        category: string;
        type: string;
        startDate: string;
        endDate: string;
    };
    setFilters: (filters: any) => void;
};

export default function ExpenseFilters({ filters, setFilters }: FilterProps) {
    const handleChange = (key: string, value: string) => {
        setFilters((prev: any) => ({ ...prev, [key]: value }));
    };

    return (
        <div className="bg-white p-4 rounded shadow space-y-4 mb-4">
            <h3 className="font-bold text-gray-700">Filters (Note: This uses client-side filtering logic for the list)</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                    <label className="block text-sm text-gray-600">Category</label>
                    <select
                        value={filters.category}
                        onChange={(e) => handleChange("category", e.target.value)}
                        className="w-full border rounded p-2 text-sm"
                    >
                        <option value="">All Categories</option>
                        {CATEGORIES.map((c) => (
                            <option key={c} value={c}>
                                {c}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="block text-sm text-gray-600">Type</label>
                    <select
                        value={filters.type}
                        onChange={(e) => handleChange("type", e.target.value)}
                        className="w-full border rounded p-2 text-sm"
                    >
                        <option value="">All Types</option>
                        {TYPES.map((t) => (
                            <option key={t.value} value={t.value}>
                                {t.label}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="block text-sm text-gray-600">Start Date</label>
                    <input
                        type="date"
                        value={filters.startDate}
                        onChange={(e) => handleChange("startDate", e.target.value)}
                        className="w-full border rounded p-2 text-sm"
                    />
                </div>

                <div>
                    <label className="block text-sm text-gray-600">End Date</label>
                    <input
                        type="date"
                        value={filters.endDate}
                        onChange={(e) => handleChange("endDate", e.target.value)}
                        className="w-full border rounded p-2 text-sm"
                    />
                </div>
            </div>
        </div>
    );
}
