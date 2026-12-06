
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../services/api";

import {
    ArrowLeft,
    RefreshCw,
    CheckCircle,
    AlertCircle,
    Building2,
    History,
    MapPin
} from "lucide-react";

import {
    MapContainer,
    TileLayer,
    CircleMarker,
    Popup
} from "react-leaflet";

import "leaflet/dist/leaflet.css";

function AdminComplaintDetails() {
    const { id } = useParams();

    const [complaint, setComplaint] = useState(null);
    const [departments, setDepartments] = useState([]);
    const [history, setHistory] = useState([]);

    const [selectedDepartment, setSelectedDepartment] = useState("");
    const [selectedStatus, setSelectedStatus] = useState("");
    const [remarks, setRemarks] = useState("");

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const getData = (response) =>
        response.data?.data ?? response.data;

    const hasCoordinates = (latitude, longitude) => {
        if (
            latitude === null ||
            latitude === undefined ||
            latitude === "" ||
            longitude === null ||
            longitude === undefined ||
            longitude === ""
        ) {
            return false;
        }

        const lat = Number(latitude);
        const lng = Number(longitude);

        return (
            Number.isFinite(lat) &&
            Number.isFinite(lng) &&
            lat >= -90 &&
            lat <= 90 &&
            lng >= -180 &&
            lng <= 180
        );
    };

    const fetchDetails = async () => {
        try {
            setLoading(true);
            setError("");

            const [
                complaintsResponse,
                departmentsResponse,
                historyResponse
            ] = await Promise.all([
                api.get("/admin/complaints"),
                api.get("/departments"),
                api.get(`/admin/complaints/${id}/history`)
            ]);

            const complaints = getData(complaintsResponse);
            const departmentList = getData(departmentsResponse);
            const historyList = getData(historyResponse);

            const foundComplaint = Array.isArray(complaints)
                ? complaints.find(
                    (item) => String(item.id) === String(id)
                )
                : null;

            if (!foundComplaint) {
                setComplaint(null);
                setError("Complaint not found.");
                return;
            }

            setComplaint(foundComplaint);

            setDepartments(
                Array.isArray(departmentList) ? departmentList : []
            );

            setHistory(
                Array.isArray(historyList) ? historyList : []
            );

            setSelectedDepartment(
                foundComplaint.departmentId
                    ? String(foundComplaint.departmentId)
                    : ""
            );

            setSelectedStatus(foundComplaint.status || "");
            setRemarks(foundComplaint.adminRemarks || "");

        } catch (err) {
            console.error("Failed to load complaint:", err);

            setError(
                err.response?.data?.message ||
                "Unable to load complaint details."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDetails();
    }, [id]);

    const handleAssignDepartment = async () => {
        if (!selectedDepartment) {
            setError("Please select a department.");
            return;
        }

        try {
            setSaving(true);
            setError("");
            setMessage("");

            await api.put(
                `/admin/complaints/${id}/assign/${selectedDepartment}`
            );

            setMessage("Department assigned successfully.");

            await fetchDetails();

        } catch (err) {
            console.error("Department assignment failed:", err);

            setError(
                err.response?.data?.message ||
                "Unable to assign department."
            );
        } finally {
            setSaving(false);
        }
    };

    const handleUpdateStatus = async () => {
        if (!selectedStatus) {
            setError("Please select a complaint status.");
            return;
        }

        try {
            setSaving(true);
            setError("");
            setMessage("");

            await api.put(`/admin/complaints/${id}/status`, {
                status: selectedStatus,
                remarks: remarks
            });

            setMessage("Complaint status updated successfully.");

            await fetchDetails();

        } catch (err) {
            console.error("Status update failed:", err);

            setError(
                err.response?.data?.message ||
                "Unable to update complaint status."
            );
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-gray-100">
                Loading complaint details...
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-100 p-6 md:p-8">

            {/* Back Navigation */}
            <Link
                to="/admin/complaints"
                className="mb-6 inline-flex items-center gap-2 font-medium text-blue-600 transition hover:text-blue-800"
            >
                <ArrowLeft size={18} />
                Back to Complaints
            </Link>

            {/* Error Message */}
            {error && (
                <div className="mb-5 flex gap-2 rounded-lg bg-red-50 p-4 text-red-700">
                    <AlertCircle size={20} />
                    {error}
                </div>
            )}

            {/* Success Message */}
            {message && (
                <div className="mb-5 flex gap-2 rounded-lg bg-green-50 p-4 text-green-700">
                    <CheckCircle size={20} />
                    {message}
                </div>
            )}

            {!complaint ? (
                <div className="rounded-xl bg-white p-8 text-center shadow-sm">
                    Complaint details are unavailable.
                </div>
            ) : (
                <>

                    {/* Complaint Information */}
                    <section className="mb-6 rounded-xl bg-white p-6 shadow-sm">

                        <div className="mb-5 flex flex-wrap justify-between gap-3">
                            <div>
                                <h1 className="text-2xl font-bold text-gray-800">
                                    {complaint.title}
                                </h1>

                                <p className="mt-1 text-gray-500">
                                    Complaint ID: #{complaint.id}
                                </p>
                            </div>

                            <span className="h-fit rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
                                {complaint.status?.replaceAll("_", " ")}
                            </span>
                        </div>

                        <div className="grid gap-5 text-sm md:grid-cols-2">

                            <div>
                                <p className="text-gray-500">Category</p>
                                <p className="mt-1 font-semibold">
                                    {complaint.category?.replaceAll("_", " ")}
                                </p>
                            </div>

                            <div>
                                <p className="text-gray-500">Citizen</p>
                                <p className="mt-1 font-semibold">
                                    {complaint.citizenName || "N/A"}
                                </p>
                            </div>

                            <div>
                                <p className="text-gray-500">Location</p>
                                <p className="mt-1 font-semibold">
                                    {complaint.location || "Not provided"}
                                </p>
                            </div>

                            <div>
                                <p className="text-gray-500">Department</p>
                                <p className="mt-1 font-semibold">
                                    {complaint.departmentName || "Not assigned"}
                                </p>
                            </div>

                        </div>

                        <div className="mt-6">
                            <p className="text-sm text-gray-500">
                                Description
                            </p>

                            <p className="mt-2 whitespace-pre-wrap text-gray-800">
                                {complaint.description}
                            </p>
                        </div>

                    </section>

                    {/* Complaint Location Map */}
                    <section className="mb-6 rounded-xl bg-white p-6 shadow-sm">

                        <h2 className="mb-4 flex items-center gap-2 text-xl font-bold text-gray-800">
                            <MapPin className="text-blue-600" />
                            Complaint Location Map
                        </h2>

                        {hasCoordinates(
                            complaint.latitude,
                            complaint.longitude
                        ) ? (
                            <>
                                <div className="mb-4 text-sm text-gray-600">
                                    <p>Latitude: {complaint.latitude}</p>
                                    <p>Longitude: {complaint.longitude}</p>
                                </div>

                                <MapContainer
                                    center={[
                                        Number(complaint.latitude),
                                        Number(complaint.longitude)
                                    ]}
                                    zoom={16}
                                    scrollWheelZoom={true}
                                    className="h-80 w-full rounded-xl border border-gray-300"
                                >
                                    <TileLayer
                                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                                    />

                                    <CircleMarker
                                        center={[
                                            Number(complaint.latitude),
                                            Number(complaint.longitude)
                                        ]}
                                        radius={10}
                                        pathOptions={{
                                            color: "green",
                                            fillColor: "green",
                                            fillOpacity: 0.8
                                        }}
                                    >
                                        <Popup>
                                            <strong>{complaint.title}</strong>
                                            <br />
                                            Complaint ID: #{complaint.id}
                                            <br />
                                            {complaint.location || "Reported location"}
                                        </Popup>
                                    </CircleMarker>
                                </MapContainer>
                            </>
                        ) : (
                            <div className="rounded-lg bg-yellow-50 p-4 text-yellow-800">
                                GPS coordinates are not available for this complaint.
                            </div>
                        )}

                    </section>

                    {/* Complaint Image */}
                    {complaint.imageUrl && (
                        <section className="mb-6 rounded-xl bg-white p-6 shadow-sm">
                            <h2 className="mb-3 text-xl font-bold text-gray-800">
                                Complaint Image
                            </h2>

                            <img
                                src={complaint.imageUrl}
                                alt="Complaint"
                                className="w-full max-w-md rounded-lg border"
                            />
                        </section>
                    )}

                    {/* Department Assignment */}
                    <section className="mb-6 rounded-xl bg-white p-6 shadow-sm">

                        <h2 className="mb-5 flex items-center gap-2 text-xl font-bold text-gray-800">
                            <Building2 className="text-blue-600" />
                            Assign Department
                        </h2>

                        <div className="flex flex-col gap-3 sm:flex-row">

                            <select
                                value={selectedDepartment}
                                onChange={(e) =>
                                    setSelectedDepartment(e.target.value)
                                }
                                className="flex-1 rounded-lg border px-4 py-3"
                            >
                                <option value="">
                                    Select Department
                                </option>

                                {departments.map((department) => (
                                    <option
                                        key={department.id}
                                        value={department.id}
                                    >
                                        {department.departmentName}
                                    </option>
                                ))}
                            </select>

                            <button
                                onClick={handleAssignDepartment}
                                disabled={saving}
                                className="rounded-lg bg-blue-600 px-6 py-3 text-white transition hover:bg-blue-700 disabled:opacity-50"
                            >
                                {saving ? "Saving..." : "Assign Department"}
                            </button>

                        </div>

                    </section>

                    {/* Status Update */}
                    <section className="mb-6 rounded-xl bg-white p-6 shadow-sm">

                        <h2 className="mb-5 text-xl font-bold text-gray-800">
                            Update Complaint Status
                        </h2>

                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Select Status
                        </label>

                        <select
                            value={selectedStatus}
                            onChange={(e) =>
                                setSelectedStatus(e.target.value)
                            }
                            className="mb-4 w-full rounded-lg border px-4 py-3"
                        >
                            <option value="SUBMITTED">Submitted</option>
                            <option value="UNDER_REVIEW">Under Review</option>
                            <option value="ASSIGNED">Assigned</option>
                            <option value="IN_PROGRESS">In Progress</option>
                            <option value="RESOLVED">Resolved</option>
                            <option value="REJECTED">Rejected</option>
                        </select>

                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Admin Remarks
                        </label>

                        <textarea
                            value={remarks}
                            onChange={(e) => setRemarks(e.target.value)}
                            rows="4"
                            maxLength="1000"
                            placeholder="Enter remarks about this complaint..."
                            className="mb-4 w-full rounded-lg border px-4 py-3"
                        />

                        <button
                            onClick={handleUpdateStatus}
                            disabled={saving}
                            className="rounded-lg bg-green-600 px-6 py-3 text-white transition hover:bg-green-700 disabled:opacity-50"
                        >
                            {saving ? "Saving..." : "Update Status"}
                        </button>

                    </section>

                    {/* Complaint History */}
                    <section className="rounded-xl bg-white p-6 shadow-sm">

                        <div className="mb-5 flex items-center justify-between">

                            <h2 className="flex items-center gap-2 text-xl font-bold text-gray-800">
                                <History className="text-blue-600" />
                                Complaint History
                            </h2>

                            <button
                                onClick={fetchDetails}
                                className="flex items-center gap-2 text-blue-600 transition hover:text-blue-800"
                            >
                                <RefreshCw size={16} />
                                Refresh
                            </button>

                        </div>

                        {history.length === 0 ? (
                            <p className="text-gray-500">
                                No history records found.
                            </p>
                        ) : (
                            <div className="space-y-4">

                                {history.map((item) => (
                                    <div
                                        key={item.id}
                                        className="border-l-4 border-blue-500 py-2 pl-4"
                                    >
                                        <p className="font-semibold text-gray-800">
                                            {item.oldStatus || "New"} → {item.newStatus}
                                        </p>

                                        <p className="mt-1 text-sm text-gray-600">
                                            {item.remarks || "No remarks"}
                                        </p>

                                        <p className="mt-2 text-xs text-gray-400">
                                            Updated by: {item.updatedByName || "Admin"}
                                            {" · "}
                                            {item.updatedAt
                                                ? new Date(item.updatedAt).toLocaleString()
                                                : ""}
                                        </p>
                                    </div>
                                ))}

                            </div>
                        )}

                    </section>

                </>
            )}

        </div>
    );
}

export default AdminComplaintDetails;
