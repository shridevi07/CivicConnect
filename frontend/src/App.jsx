
import { Navigate, Route, Routes } from "react-router-dom";

import ProtectedRoute from "./routes/ProtectedRoute";

import AdminLayout from "./pages/AdminLayout";
import CitizenLayout from "./pages/CitizenLayout";

import Login from "./pages/Login";
import Unauthorized from "./pages/Unauthorized";

import AdminDashboard from "./pages/AdminDashboard";
import AdminComplaints from "./pages/AdminComplaints";
import AdminComplaintDetails from "./pages/AdminComplaintDetails";
import AdminDepartments from "./pages/AdminDepartments";

import CitizenDashboard from "./pages/CitizenDashboard";
import ReportIssue from "./pages/ReportIssue";
import MyComplaints from "./pages/MyComplaints";
import ComplaintDetails from "./pages/ComplaintDetails";

function App() {
    return (
        <Routes>

            {/* Default Route */}
            <Route
                path="/"
                element={<Navigate to="/login" replace />}
            />

            {/* Public Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/unauthorized" element={<Unauthorized />} />

            {/* Admin Routes */}
            <Route element={<ProtectedRoute allowedRoles={["ADMIN"]} />}>
                <Route element={<AdminLayout />}>
                    <Route
                        path="/admin/dashboard"
                        element={<AdminDashboard />}
                    />

                    <Route
                        path="/admin/complaints"
                        element={<AdminComplaints />}
                    />

                    <Route
                        path="/admin/complaints/:id"
                        element={<AdminComplaintDetails />}
                    />

                    <Route
                        path="/admin/departments"
                        element={<AdminDepartments />}
                    />
                </Route>
            </Route>

            {/* Citizen Routes */}
            <Route element={<ProtectedRoute allowedRoles={["CITIZEN"]} />}>
                <Route element={<CitizenLayout />}>
                    <Route
                        path="/citizen/dashboard"
                        element={<CitizenDashboard />}
                    />

                    <Route
                        path="/citizen/report"
                        element={<ReportIssue />}
                    />

                    <Route
                        path="/citizen/complaints"
                        element={<MyComplaints />}
                    />

                    <Route
                        path="/citizen/complaints/:id"
                        element={<ComplaintDetails />}
                    />
                </Route>
            </Route>

            {/* Invalid Routes */}
            <Route
                path="*"
                element={<Navigate to="/login" replace />}
            />

        </Routes>
    );
}

export default App;
