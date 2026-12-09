
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";

import {
    Landmark,
    Mail,
    Lock,
    Eye,
    EyeOff,
    ShieldCheck,
    User,
    Phone
} from "lucide-react";

function Login() {
    const { login, loading } = useAuth();
    const navigate = useNavigate();

    const [isRegister, setIsRegister] = useState(false);

    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        try {
            if (isRegister) {
                setSubmitting(true);

                await api.post("/auth/register", {
                    name,
                    email,
                    password,
                    phone
                });

                setSuccess("Registration successful! Logging you in...");

                const user = await login(email, password);

                if (user.role === "CITIZEN") {
                    navigate("/citizen/dashboard");
                } else {
                    setError("Unexpected user role.");
                }

            } else {
                const user = await login(email, password);

                if (user.role === "ADMIN") {
                    navigate("/admin/dashboard");
                } else if (user.role === "CITIZEN") {
                    navigate("/citizen/dashboard");
                } else {
                    setError("User role not recognized.");
                }
            }

        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.message ||
                (isRegister
                    ? "Registration failed. Please try again."
                    : "Login failed. Please check your credentials.")
            );
        } finally {
            setSubmitting(false);
        }
    };

    const switchMode = () => {
        setIsRegister(!isRegister);
        setError("");
        setSuccess("");
        setName("");
        setPhone("");
        setEmail("");
        setPassword("");
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 px-4 py-10">

            <div className="w-full max-w-md">

                <div className="mb-8 text-center">
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 shadow-lg">
                        <Landmark size={35} className="text-white" />
                    </div>

                    <h1 className="text-3xl font-bold text-white">
                        CivicConnect
                    </h1>

                    <p className="mt-2 text-sm text-blue-200">
                        Smart Community Issue Management System
                    </p>
                </div>

                <div className="rounded-2xl bg-white p-7 shadow-2xl sm:p-9">

                    <div className="mb-7 text-center">
                        <h2 className="text-2xl font-bold text-gray-800">
                            {isRegister ? "Create Account" : "Welcome Back"}
                        </h2>

                        <p className="mt-2 text-gray-500">
                            {isRegister
                                ? "Register as a citizen to report issues"
                                : "Sign in to access your account"}
                        </p>
                    </div>

                    {error && (
                        <div className="mb-5 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                            {error}
                        </div>
                    )}

                    {success && (
                        <div className="mb-5 rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-700">
                            {success}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5">

                        {isRegister && (
                            <>
                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                                        Full Name
                                    </label>

                                    <div className="relative">
                                        <User size={19} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />

                                        <input
                                            type="text"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            placeholder="Enter your full name"
                                            required
                                            className="w-full rounded-lg border border-gray-300 py-3 pl-11 pr-4 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                                        Phone Number
                                    </label>

                                    <div className="relative">
                                        <Phone size={19} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />

                                        <input
                                            type="tel"
                                            value={phone}
                                            onChange={(e) => setPhone(e.target.value)}
                                            placeholder="Enter your phone number"
                                            required
                                            className="w-full rounded-lg border border-gray-300 py-3 pl-11 pr-4 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                        />
                                    </div>
                                </div>
                            </>
                        )}

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-gray-700">
                                Email Address
                            </label>

                            <div className="relative">
                                <Mail size={19} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />

                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Enter your email"
                                    required
                                    autoComplete="username"
                                    className="w-full rounded-lg border border-gray-300 py-3 pl-11 pr-4 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-gray-700">
                                Password
                            </label>

                            <div className="relative">
                                <Lock size={19} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />

                                <input
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Enter your password"
                                    required
                                    autoComplete={isRegister ? "new-password" : "current-password"}
                                    className="w-full rounded-lg border border-gray-300 py-3 pl-11 pr-12 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                                    aria-label="Toggle password visibility"
                                >
                                    {showPassword
                                        ? <EyeOff size={20} />
                                        : <Eye size={20} />}
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading || submitting}
                            className="flex w-full items-center justify-center rounded-lg bg-blue-600 py-3 font-semibold text-white shadow-md transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {loading || submitting
                                ? "Please wait..."
                                : isRegister
                                    ? "Create Account"
                                    : "Sign In"}
                        </button>

                    </form>

                    <div className="mt-6 text-center text-sm text-gray-600">
                        {isRegister
                            ? "Already have an account?"
                            : "Don't have an account?"}

                        <button
                            type="button"
                            onClick={switchMode}
                            className="ml-2 font-semibold text-blue-600 hover:text-blue-800"
                        >
                            {isRegister ? "Sign In" : "Register"}
                        </button>
                    </div>

                    <div className="mt-7 flex items-center justify-center gap-2 border-t border-gray-100 pt-5 text-sm text-gray-500">
                        <ShieldCheck size={18} className="text-green-600" />
                        Secure authentication
                    </div>

                </div>

                <p className="mt-6 text-center text-sm text-blue-200">
                    Making communities better, one issue at a time.
                </p>

            </div>
        </div>
    );
}

export default Login;
