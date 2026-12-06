
import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

import {
    LayoutDashboard,
    PlusCircle,
    FileText,
    LogOut,
    Users,
    Menu,
    X
} from "lucide-react";

function CitizenLayout() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate("/login");
        setMobileMenuOpen(false);
    };

    const navLinkClass = ({ isActive }) =>
        `flex items-center gap-3 px-4 py-3 rounded-lg transition ${
            isActive
                ? "bg-blue-600 text-white"
                : "text-gray-300 hover:bg-gray-700 hover:text-white"
        }`;

    const closeMobileMenu = () => {
        setMobileMenuOpen(false);
    };

    const navigationLinks = (
        <>
            <NavLink
                to="/citizen/dashboard"
                className={navLinkClass}
                onClick={closeMobileMenu}
            >
                <LayoutDashboard size={20} />
                Dashboard
            </NavLink>

            <NavLink
                to="/citizen/report"
                className={navLinkClass}
                onClick={closeMobileMenu}
            >
                <PlusCircle size={20} />
                Report an Issue
            </NavLink>

            <NavLink
                to="/citizen/complaints"
                className={navLinkClass}
                onClick={closeMobileMenu}
            >
                <FileText size={20} />
                My Complaints
            </NavLink>
        </>
    );

    const userSection = (
        <>
            <div className="mb-4 flex items-center gap-3 px-2">

                <div className="rounded-full bg-blue-600 p-2">
                    <Users size={20} />
                </div>

                <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">
                        {user?.name || "Citizen"}
                    </p>

                    <p className="text-xs text-gray-400">
                        Citizen
                    </p>
                </div>

            </div>

            <button
                onClick={handleLogout}
                className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-gray-300 transition hover:bg-red-600 hover:text-white"
            >
                <LogOut size={20} />
                Logout
            </button>
        </>
    );

    return (
        <div className="flex min-h-screen bg-gray-100">

            {/* Desktop Sidebar */}
            <aside className="hidden min-h-screen w-64 flex-col bg-gray-900 text-white md:flex">

                <div className="border-b border-gray-700 p-6">
                    <h1 className="text-2xl font-bold text-blue-400">
                        CivicConnect
                    </h1>

                    <p className="mt-1 text-sm text-gray-400">
                        Citizen Portal
                    </p>
                </div>

                <nav className="flex-1 space-y-2 p-4">
                    {navigationLinks}
                </nav>

                <div className="border-t border-gray-700 p-4">
                    {userSection}
                </div>

            </aside>

            {/* Mobile Layout */}
            <div className="flex min-w-0 flex-1 flex-col">

                <header className="flex items-center justify-between bg-gray-900 px-4 py-4 text-white md:hidden">

                    <div>
                        <h1 className="text-xl font-bold text-blue-400">
                            CivicConnect
                        </h1>

                        <p className="text-xs text-gray-400">
                            Citizen Portal
                        </p>
                    </div>

                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="rounded-lg p-2 hover:bg-gray-700"
                        aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                    >
                        {mobileMenuOpen ? (
                            <X size={25} />
                        ) : (
                            <Menu size={25} />
                        )}
                    </button>

                </header>

                {/* Mobile Navigation Menu */}
                {mobileMenuOpen && (
                    <div className="bg-gray-900 px-4 pb-4 text-white md:hidden">

                        <nav className="space-y-2">
                            {navigationLinks}
                        </nav>

                        <div className="mt-4 border-t border-gray-700 pt-4">
                            {userSection}
                        </div>

                    </div>
                )}

                {/* Main Content */}
                <main className="min-w-0 flex-1">
                    <Outlet />
                </main>

            </div>

        </div>
    );
}

export default CitizenLayout;
