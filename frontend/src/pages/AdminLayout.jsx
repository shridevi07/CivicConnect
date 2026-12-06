
import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

import {
    LayoutDashboard,
    FileText,
    Building2,
    LogOut,
    Landmark,
    Menu,
    X
} from "lucide-react";

function AdminLayout() {
    const { logout, user } = useAuth();
    const navigate = useNavigate();

    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const navigationItems = [
        {
            name: "Dashboard",
            path: "/admin/dashboard",
            icon: LayoutDashboard
        },
        {
            name: "All Complaints",
            path: "/admin/complaints",
            icon: FileText
        },
        {
            name: "Departments",
            path: "/admin/departments",
            icon: Building2
        }
    ];

    const handleLogout = () => {
        logout();
        navigate("/login");
        setMobileMenuOpen(false);
    };

    const closeMobileMenu = () => {
        setMobileMenuOpen(false);
    };

    const navigationLinks = (
        <>
            <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                Main Menu
            </p>

            <div className="space-y-2">

                {navigationItems.map((item) => {
                    const Icon = item.icon;

                    return (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.path === "/admin/dashboard"}
                            onClick={closeMobileMenu}
                            className={({ isActive }) =>
                                `flex items-center gap-3 rounded-lg px-4 py-3 transition ${
                                    isActive
                                        ? "bg-blue-600 text-white"
                                        : "text-slate-300 hover:bg-slate-800 hover:text-white"
                                }`
                            }
                        >
                            <Icon size={20} />

                            <span className="font-medium">
                                {item.name}
                            </span>
                        </NavLink>
                    );
                })}

            </div>
        </>
    );

    const adminProfile = (
        <>
            <p className="mb-3 px-3 text-sm text-slate-300">
                Logged in as
            </p>

            <p className="mb-4 truncate px-3 font-semibold">
                {user?.name || "Administrator"}
            </p>

            <button
                onClick={handleLogout}
                className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-red-300 transition hover:bg-red-500 hover:text-white"
            >
                <LogOut size={20} />
                Logout
            </button>
        </>
    );

    return (
        <div className="min-h-screen bg-gray-100 md:flex">

            {/* Desktop Sidebar */}
            <aside className="hidden min-h-screen w-64 shrink-0 flex-col bg-slate-900 text-white md:flex">

                <div className="flex items-center gap-3 border-b border-slate-700 px-6 py-6">

                    <Landmark size={30} className="text-blue-400" />

                    <div>
                        <h1 className="text-xl font-bold">
                            CivicConnect
                        </h1>

                        <p className="text-xs text-slate-400">
                            Admin Panel
                        </p>
                    </div>

                </div>

                <nav className="flex-1 p-4">
                    {navigationLinks}
                </nav>

                <div className="border-t border-slate-700 p-4">
                    {adminProfile}
                </div>

            </aside>

            {/* Mobile Layout */}
            <div className="flex min-w-0 flex-1 flex-col">

                <header className="flex items-center justify-between bg-slate-900 px-4 py-4 text-white md:hidden">

                    <div className="flex items-center gap-3">

                        <Landmark size={27} className="text-blue-400" />

                        <div>
                            <h1 className="text-lg font-bold">
                                CivicConnect
                            </h1>

                            <p className="text-xs text-slate-400">
                                Admin Panel
                            </p>
                        </div>

                    </div>

                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="rounded-lg p-2 transition hover:bg-slate-700"
                        aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                    >
                        {mobileMenuOpen ? (
                            <X size={25} />
                        ) : (
                            <Menu size={25} />
                        )}
                    </button>

                </header>

                {/* Mobile Navigation */}
                {mobileMenuOpen && (
                    <div className="bg-slate-900 px-4 pb-4 text-white md:hidden">

                        <nav>
                            {navigationLinks}
                        </nav>

                        <div className="mt-4 border-t border-slate-700 pt-4">
                            {adminProfile}
                        </div>

                    </div>
                )}

                {/* Admin Page Content */}
                <main className="min-w-0 flex-1">
                    <Outlet />
                </main>

            </div>

        </div>
    );
}

export default AdminLayout;
