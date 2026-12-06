
import { Link, useNavigate } from "react-router-dom";

import {
    ShieldAlert,
    ArrowLeft,
    LogIn,
    Home
} from "lucide-react";

function Unauthorized() {
    const navigate = useNavigate();

    return (
        <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 px-4 py-10">

            <div className="w-full max-w-lg rounded-2xl bg-white p-8 text-center shadow-2xl sm:p-10">

                {/* Error Icon */}
                <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-red-50">
                    <ShieldAlert
                        size={55}
                        className="text-red-500"
                    />
                </div>

                {/* Error Message */}
                <p className="mb-2 text-sm font-bold uppercase tracking-widest text-red-500">
                    Error 403
                </p>

                <h1 className="mb-4 text-3xl font-bold text-gray-800 sm:text-4xl">
                    Access Denied
                </h1>

                <p className="mx-auto mb-8 max-w-sm leading-relaxed text-gray-500">
                    Sorry! You do not have permission to access this page.
                    Please sign in with an account that has the required access.
                </p>

                {/* Action Buttons */}
                <div className="flex flex-col justify-center gap-3 sm:flex-row">

                    <button
                        onClick={() => navigate(-1)}
                        className="flex items-center justify-center gap-2 rounded-lg border border-gray-300 px-5 py-3 font-semibold text-gray-700 transition hover:bg-gray-100"
                    >
                        <ArrowLeft size={18} />
                        Go Back
                    </button>

                    <Link
                        to="/login"
                        className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white shadow-md transition hover:bg-blue-700"
                    >
                        <LogIn size={18} />
                        Go to Login
                    </Link>

                </div>

                {/* Branding */}
                <div className="mt-9 border-t border-gray-100 pt-6">
                    <div className="flex items-center justify-center gap-2 text-gray-700">
                        <Home size={19} className="text-blue-600" />
                        <span className="font-bold">CivicConnect</span>
                    </div>

                    <p className="mt-2 text-xs text-gray-400">
                        Smart Community Issue Management System
                    </p>
                </div>

            </div>

        </div>
    );
}

export default Unauthorized;
