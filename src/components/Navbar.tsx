import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
    const location = useLocation();

    const isActive = (path: string) => {
        return location.pathname === path
            ? "text-blue-600 font-bold border-b-2 border-blue-600"
            : "text-gray-600 hover:text-blue-500";
    };

    return (
        <nav className="bg-white shadow-md p-4 sticky top-0 z-50">
            <div className="container mx-auto flex justify-between items-center">
                <h1 className="text-xl font-bold text-gray-800">Expense Tracker</h1>
                <div className="flex gap-6">
                    <Link to="/" className={`px-2 py-1 ${isActive("/")}`}>
                        Dashboard
                    </Link>
                    <Link to="/expenses" className={`px-2 py-1 ${isActive("/expenses")}`}>
                        Expenses
                    </Link>
                    <Link to="/reports" className={`px-2 py-1 ${isActive("/reports")}`}>
                        Reports
                    </Link>
                </div>
            </div>
        </nav>
    );
}
