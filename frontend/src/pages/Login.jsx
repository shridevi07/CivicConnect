
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

import {
    Landmark,
    Mail,
    Lock,
    Eye,
    EyeOff,
    ShieldCheck
} from "lucide-react";

function Login() {
    const { login, loading } = useAuth();
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            const user = await login(email, password);

            if (user.role === "ADMIN") {
                navigate("/admin/dashboard");
            } else if (user.role === "CITIZEN") {
                navigate("/citizen/dashboard");
            } else {
                setError("User role not recognized.");
            }

        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.message ||
                "Login failed. Please check your credentials."
            );
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 px-4 py-10">

            <div className="w-full max-w-md">

                {/* Branding */}
                <div className="mb-8 text-center">

                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 shadow-lg shadow-blue-900/40">
                        <Landmark size={35} className="text-white" />
                    </div>

                    <h1 className="text-3xl font-bold tracking-wide text-white">
                        CivicConnect
                    </h1>

                    <p className="mt-2 text-sm text-blue-200">
                        Smart Community Issue Management System
                    </p>

                </div>

                {/* Login Card */}
                <div className="rounded-2xl bg-white p-7 shadow-2xl sm:p-9">

                    <div className="mb-7 text-center">

                        <h2 className="text-2xl font-bold text-gray-800">
                            Welcome Back
                        </h2>

                        <p className="mt-2 text-gray-500">
                            Sign in to access your account
                        </p>

                    </div>

                    {/* Error Message */}
                    {error && (
                        <div className="mb-5 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5">

                        {/* Email */}
                        <div>

                            <label className="mb-2 block text-sm font-semibold text-gray-700">
                                Email Address
                            </label>

                            <div className="relative">

                                <Mail
                                    size={19}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                />

                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Enter your email"
                                    required
                                    autoComplete="username"
                                    className="w-full rounded-lg border border-gray-300 py-3 pl-11 pr-4 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                />

                            </div>

                        </div>

                        {/* Password */}
                        <div>

                            <label className="mb-2 block text-sm font-semibold text-gray-700">
                                Password
                            </label>

                            <div className="relative">

                                <Lock
                                    size={19}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                />

                                <input
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Enter your password"
                                    required
                                    autoComplete="current-password"
                                    className="w-full rounded-lg border border-gray-300 py-3 pl-11 pr-12 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-blue-600"
                                    aria-label={showPassword ? "Hide password" : "Show password"}
                                >
                                    {showPassword ? (
                                        <EyeOff size={20} />
                                    ) : (
                                        <Eye size={20} />
                                    )}
                                </button>

                            </div>

                        </div>

                        {/* Login Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 py-3 font-semibold text-white shadow-md transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {loading ? "Signing in..." : "Sign In"}
                        </button>

                    </form>

                    {/* Security Information */}
                    <div className="mt-7 flex items-center justify-center gap-2 border-t border-gray-100 pt-5 text-sm text-gray-500">

                        <ShieldCheck size={18} className="text-green-600" />

                        Secure authentication

                    </div>

                </div>

                {/* Footer */}
                <p className="mt-6 text-center text-sm text-blue-200">
                    Making communities better, one issue at a time.
                </p>

            </div>

        </div>
    );
}

export default Login;
