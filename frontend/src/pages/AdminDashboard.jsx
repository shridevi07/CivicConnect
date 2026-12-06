
import { useEffect, useState } from "react";
import api from "../services/api";

import {
    FileText,
    Clock,
    CheckCircle,
    AlertCircle,
    RefreshCw,
    Activity
} from "lucide-react";

import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from "recharts";

function AdminDashboard() {
    const [analytics, setAnalytics] = useState(null);
    const [complaints, setComplaints] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchDashboardData = async () => {
        setLoading(true);
        setError("");

        try {
            const [analyticsResponse, complaintsResponse] =
                await Promise.all([
                    api.get("/admin/dashboard/analytics"),
                    api.get("/admin/complaints")
                ]);

            const analyticsData =
                analyticsResponse.data?.data ?? analyticsResponse.data;

            const complaintsData =
                complaintsResponse.data?.data ?? complaintsResponse.data;

            setAnalytics(analyticsData);

            setComplaints(
                Array.isArray(complaintsData) ? complaintsData : []
            );
        } catch (err) {
            console.error("Dashboard error:", err);

            setError(
                err.response?.data?.message ||
                "Unable to load dashboard information."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const getCount = (...keys) => {
        for (const key of keys) {
            const value = analytics?.[key];

            if (value !== undefined && value !== null) {
                return Number(value) || 0;
            }
        }

        return 0;
    };

    const total = getCount("total", "totalComplaints");
    const submitted = getCount("submitted", "submittedComplaints");
    const underReview = getCount("underReview", "underReviewComplaints");
    const inProgress = getCount("inProgress", "inProgressComplaints");
    const resolved = getCount("resolved", "resolvedComplaints");

    const chartData = [
        { status: "Submitted", count: submitted },
        { status: "Under Review", count: underReview },
        { status: "In Progress", count: inProgress },
        { status: "Resolved", count: resolved },
        {
            status: "Assigned",
            count: getCount("assigned", "assignedComplaints")
        },
        {
            status: "Rejected",
            count: getCount("rejected", "rejectedComplaints")
        }
    ];

    const statCards = [
        {
            title: "Total Complaints",
            value: total,
            icon: FileText,
            color: "text-blue-600",
            bg: "bg-blue-100"
        },
        {
            title: "Submitted",
            value: submitted,
            icon: AlertCircle,
            color: "text-orange-600",
            bg: "bg-orange-100"
        },
        {
            title: "Under Review",
            value: underReview,
            icon: Clock,
            color: "text-yellow-600",
            bg: "bg-yellow-100"
        },
        {
            title: "In Progress",
            value: inProgress,
            icon: Activity,
            color: "text-purple-600",
            bg: "bg-purple-100"
        },
        {
            title: "Resolved",
            value: resolved,
            icon: CheckCircle,
            color: "text-green-600",
            bg: "bg-green-100"
        }
    ];

    return (
        <div className="min-h-screen bg-gray-100 p-6 md:p-8">

            {/* Page Heading */}
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800">
                        Admin Dashboard
                    </h1>

                    <p className="mt-2 text-gray-600">
                        Monitor and manage community complaints.
                    </p>
                </div>

                <button
                    onClick={fetchDashboardData}
                    disabled={loading}
                    className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:opacity-50"
                >
                    <RefreshCw size={18} />
                    Refresh
                </button>
            </div>

            {/* Loading */}
            {loading && (
                <div className="rounded-xl bg-white p-8 text-center shadow">
                    Loading dashboard information...
                </div>
            )}

            {/* Error */}
            {!loading && error && (
                <div className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
                    {error}

                    <button
                        onClick={fetchDashboardData}
                        className="ml-3 font-bold underline"
                    >
                        Try again
                    </button>
                </div>
            )}

            {!loading && !error && (
                <>
                    {/* Statistics Cards */}
                    <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">

                        {statCards.map((card) => {
                            const Icon = card.icon;

                            return (
                                <div
                                    key={card.title}
                                    className="rounded-xl bg-white p-6 shadow-sm transition hover:shadow-md"
                                >
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="text-sm font-medium text-gray-500">
                                                {card.title}
                                            </p>

                                            <h2 className="mt-3 text-3xl font-bold text-gray-800">
                                                {card.value}
                                            </h2>
                                        </div>

                                        <div className={`rounded-xl p-3 ${card.bg}`}>
                                            <Icon
                                                size={26}
                                                className={card.color}
                                            />
                                        </div>
                                    </div>
                                </div>
                            );
                        })}

                    </div>

                    {/* Complaint Chart */}
                    <div className="mb-8 rounded-xl bg-white p-6 shadow-sm">
                        <h2 className="mb-6 text-xl font-bold text-gray-800">
                            Complaint Status Overview
                        </h2>

                        <div className="h-80 w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={chartData}>
                                    <CartesianGrid strokeDasharray="3 3" />

                                    <XAxis
                                        dataKey="status"
                                        tick={{ fontSize: 11 }}
                                    />

                                    <YAxis allowDecimals={false} />

                                    <Tooltip />

                                    <Bar
                                        dataKey="count"
                                        fill="#2563eb"
                                        radius={[6, 6, 0, 0]}
                                    />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Recent Complaints */}
                    <div className="rounded-xl bg-white p-6 shadow-sm">
                        <h2 className="mb-5 text-xl font-bold text-gray-800">
                            Recent Complaints
                        </h2>

                        {complaints.length === 0 ? (
                            <p className="py-8 text-center text-gray-500">
                                No complaints found.
                            </p>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full min-w-[650px] text-left">
                                    <thead>
                                        <tr className="border-b bg-gray-50 text-sm text-gray-600">
                                            <th className="p-4">ID</th>
                                            <th className="p-4">Title</th>
                                            <th className="p-4">Category</th>
                                            <th className="p-4">Status</th>
                                            <th className="p-4">Location</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {complaints.slice(0, 5).map((complaint) => (
                                            <tr
                                                key={complaint.id}
                                                className="border-b hover:bg-gray-50"
                                            >
                                                <td className="p-4">
                                                    #{complaint.id}
                                                </td>

                                                <td className="p-4 font-medium text-gray-800">
                                                    {complaint.title}
                                                </td>

                                                <td className="p-4">
                                                    {complaint.category?.replaceAll("_", " ")}
                                                </td>

                                                <td className="p-4">
                                                    <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                                                        {complaint.status?.replaceAll("_", " ")}
                                                    </span>
                                                </td>

                                                <td className="p-4 text-gray-600">
                                                    {complaint.location || "Not provided"}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </>
            )}
        </div>
    );
}

export default AdminDashboard;
