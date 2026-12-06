
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import {
    FilePlus,
    ClipboardList,
    Activity
} from "lucide-react";

function CitizenDashboard() {
    const { user } = useAuth();
    const navigate = useNavigate();

    return (
        <main className="min-h-screen bg-gray-100 p-6 md:p-8">

            {/* Dashboard Heading */}
            <div className="mb-8">

                <h2 className="mb-2 text-3xl font-bold text-gray-800">
                    Citizen Dashboard
                </h2>

                <p className="text-gray-600">
                    Welcome, {user?.name || "Citizen"}!
                </p>

            </div>

            {/* Dashboard Cards */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">

                {/* Report Issue */}
                <div className="rounded-xl bg-white p-6 shadow-md">

                    <FilePlus size={35} className="mb-4 text-green-600" />

                    <h3 className="mb-2 text-xl font-bold">
                        Report an Issue
                    </h3>

                    <p className="mb-5 text-gray-600">
                        Report potholes, garbage, water leakage and other civic problems.
                    </p>

                    <button
                        onClick={() => navigate("/citizen/report")}
                        className="w-full rounded-lg bg-green-700 px-4 py-3 font-semibold text-white hover:bg-green-800"
                    >
                        Report Now
                    </button>

                </div>

                {/* My Complaints */}
                <div className="rounded-xl bg-white p-6 shadow-md">

                    <ClipboardList size={35} className="mb-4 text-blue-600" />

                    <h3 className="mb-2 text-xl font-bold">
                        My Complaints
                    </h3>

                    <p className="mb-5 text-gray-600">
                        View all the complaints you have submitted.
                    </p>

                    <button
                        onClick={() => navigate("/citizen/complaints")}
                        className="w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white hover:bg-blue-700"
                    >
                        View Complaints
                    </button>

                </div>

                {/* Track Status */}
                <div className="rounded-xl bg-white p-6 shadow-md">

                    <Activity size={35} className="mb-4 text-orange-600" />

                    <h3 className="mb-2 text-xl font-bold">
                        Track Status
                    </h3>

                    <p className="mb-5 text-gray-600">
                        Monitor the progress of your reported issues.
                    </p>

                    <button
                        onClick={() => navigate("/citizen/complaints")}
                        className="w-full rounded-lg bg-orange-500 px-4 py-3 font-semibold text-white hover:bg-orange-600"
                    >
                        Track Issues
                    </button>

                </div>

            </div>

        </main>
    );
}

export default CitizenDashboard;
