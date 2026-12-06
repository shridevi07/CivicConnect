
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { RefreshCw, ClipboardList } from "lucide-react";
import api from "../services/api";

function MyComplaints() {
    const navigate = useNavigate();

    const [complaints, setComplaints] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchComplaints = async () => {
        setLoading(true);
        setError("");

        try {
            const response = await api.get("/complaints/my");
            const result = response.data?.data ?? response.data;

            setComplaints(Array.isArray(result) ? result : []);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load your complaints."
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
        <main className="min-h-screen bg-gray-100 px-4 py-8 md:px-8">

            <div className="mx-auto max-w-6xl">

                <div className="mb-8 flex flex-wrap items-center justify-between gap-4">

                    <div>
                        <h2 className="text-3xl font-bold text-gray-800">
                            My Complaints
                        </h2>

                        <p className="mt-2 text-gray-600">
                            View and track your submitted civic issues.
                        </p>
                    </div>

                    <button
                        onClick={fetchComplaints}
                        disabled={loading}
                        className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
                    >
                        <RefreshCw size={18} />
                        Refresh
                    </button>

                </div>

                {error && (
                    <div className="mb-5 rounded-lg bg-red-100 p-4 text-red-700">
                        {error}
                    </div>
                )}

                {loading ? (

                    <div className="rounded-xl bg-white p-10 text-center shadow">
                        Loading complaints...
                    </div>

                ) : complaints.length === 0 ? (

                    <div className="rounded-xl bg-white p-10 text-center shadow">

                        <ClipboardList
                            size={50}
                            className="mx-auto mb-4 text-gray-400"
                        />

                        <h3 className="text-xl font-bold text-gray-700">
                            No Complaints Found
                        </h3>

                        <p className="mt-2 text-gray-500">
                            You have not submitted any complaints yet.
                        </p>

                        <button
                            onClick={() => navigate("/citizen/report")}
                            className="mt-6 rounded-lg bg-green-700 px-6 py-3 font-semibold text-white hover:bg-green-800"
                        >
                            Report an Issue
                        </button>

                    </div>

                ) : (

                    <div className="space-y-5">

                        {complaints.map((complaint) => (

                            <div
                                key={complaint.id}
                                className="rounded-xl bg-white p-6 shadow-md"
                            >

                                <div className="flex flex-wrap items-start justify-between gap-4">

                                    <div>
                                        <h3 className="text-xl font-bold text-gray-800">
                                            {complaint.title}
                                        </h3>

                                        <p className="mt-2 text-sm text-gray-500">
                                            Complaint ID: {complaint.id}
                                        </p>
                                    </div>

                                    <span
                                        className={`rounded-full px-4 py-2 text-sm font-semibold ${getStatusStyle(complaint.status)}`}
                                    >
                                        {complaint.status?.replaceAll("_", " ")}
                                    </span>

                                </div>

                                <p className="mt-4 text-gray-600">
                                    {complaint.description}
                                </p>

                                <div className="mt-4 grid grid-cols-1 gap-3 text-sm text-gray-600 sm:grid-cols-2">

                                    <p>
                                        <strong>Category:</strong>{" "}
                                        {complaint.category?.replaceAll("_", " ")}
                                    </p>

                                    <p>
                                        <strong>Location:</strong>{" "}
                                        {complaint.location || "Not provided"}
                                    </p>

                                    <p>
                                        <strong>Department:</strong>{" "}
                                        {complaint.departmentName || "Not assigned"}
                                    </p>

                                </div>

                                <button
                                    onClick={() =>
                                        navigate(`/citizen/complaints/${complaint.id}`)
                                    }
                                    className="mt-5 rounded-lg bg-blue-600 px-5 py-2 font-semibold text-white hover:bg-blue-700"
                                >
                                    View Details
                                </button>

                            </div>

                        ))}

                    </div>

                )}

            </div>

        </main>
    );
}

export default MyComplaints;
