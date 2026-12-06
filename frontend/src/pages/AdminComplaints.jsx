
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

import {
    FileText,
    RefreshCw,
    Eye,
    AlertCircle
} from "lucide-react";

function AdminComplaints() {
    const navigate = useNavigate();

    const [complaints, setComplaints] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchComplaints = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get("/admin/complaints");
            const data = response.data?.data ?? response.data;

            setComplaints(Array.isArray(data) ? data : []);
        } catch (err) {
            console.error("Failed to fetch complaints:", err);

            setError(
                err.response?.data?.message ||
                "Unable to load complaints. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchComplaints();
    }, []);

    const getStatusStyle = (status) => {
        const styles = {
            SUBMITTED: "bg-blue-100 text-blue-700",
            UNDER_REVIEW: "bg-yellow-100 text-yellow-700",
            ASSIGNED: "bg-purple-100 text-purple-700",
            IN_PROGRESS: "bg-orange-100 text-orange-700",
            RESOLVED: "bg-green-100 text-green-700",
            REJECTED: "bg-red-100 text-red-700"
        };

        return styles[status] || "bg-gray-100 text-gray-700";
    };

    return (
        <div className="min-h-screen bg-gray-100 p-6 md:p-8">

            {/* Page Heading */}
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800">
                        Manage Complaints
                    </h1>

                    <p className="mt-2 text-gray-600">
                        View and manage complaints submitted by citizens.
                    </p>
                </div>

                <button
                    onClick={fetchComplaints}
                    disabled={loading}
                    className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:opacity-50"
                >
                    <RefreshCw size={18} />
                    Refresh
                </button>
            </div>

            {/* Total Complaints */}
            <div className="mb-6 rounded-xl bg-white p-6 shadow-sm">
                <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-blue-100 p-3">
                        <FileText className="text-blue-600" size={26} />
                    </div>

                    <div>
                        <p className="text-sm text-gray-500">
                            Total Complaints
                        </p>

                        <p className="text-2xl font-bold text-gray-800">
                            {complaints.length}
                        </p>
                    </div>
                </div>
            </div>

            {/* Loading */}
            {loading && (
                <div className="rounded-xl bg-white p-10 text-center shadow-sm">
                    <p className="text-gray-600">
                        Loading complaints...
                    </p>
                </div>
            )}

            {/* Error */}
            {!loading && error && (
                <div className="flex items-center gap-3 rounded-xl bg-red-50 p-5 text-red-700">
                    <AlertCircle size={22} />
                    <p>{error}</p>

                    <button
                        onClick={fetchComplaints}
                        className="ml-auto font-semibold underline"
                    >
                        Try again
                    </button>
                </div>
            )}

            {/* Complaints Table */}
            {!loading && !error && (
                <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
                    <table className="w-full min-w-[900px] text-left">
                        <thead className="bg-gray-50 text-sm text-gray-600">
                            <tr>
                                <th className="p-4">ID</th>
                                <th className="p-4">Title</th>
                                <th className="p-4">Category</th>
                                <th className="p-4">Citizen</th>
                                <th className="p-4">Department</th>
                                <th className="p-4">Status</th>
                                <th className="p-4">Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {complaints.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan="7"
                                        className="p-8 text-center text-gray-500"
                                    >
                                        No complaints found.
                                    </td>
                                </tr>
                            ) : (
                                complaints.map((complaint) => (
                                    <tr
                                        key={complaint.id}
                                        className="border-t border-gray-100 transition hover:bg-gray-50"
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
                                            {complaint.citizenName || "N/A"}
                                        </td>

                                        <td className="p-4">
                                            {complaint.departmentName || "Not assigned"}
                                        </td>

                                        <td className="p-4">
                                            <span
                                                className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(complaint.status)}`}
                                            >
                                                {complaint.status?.replaceAll("_", " ")}
                                            </span>
                                        </td>

                                        <td className="p-4">
                                            <button
                                                onClick={() =>
                                                    navigate(
                                                        `/admin/complaints/${complaint.id}`
                                                    )
                                                }
                                                className="flex items-center gap-2 font-medium text-blue-600 transition hover:text-blue-800"
                                            >
                                                <Eye size={17} />
                                                Manage
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

export default AdminComplaints;
