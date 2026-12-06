
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
    MapPin,
    Calendar,
    Clock,
    User,
    Building2,
    History,
    RefreshCw
} from "lucide-react";

import {
    MapContainer,
    TileLayer,
    CircleMarker,
    Popup
} from "react-leaflet";

import "leaflet/dist/leaflet.css";

import api from "../services/api";

function ComplaintDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [complaint, setComplaint] = useState(null);
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchDetails = async () => {
        setLoading(true);
        setError("");

        try {
            const [complaintResponse, historyResponse] =
                await Promise.all([
                    api.get(`/complaints/${id}`),
                    api.get(`/complaints/${id}/history`)
                ]);

            setComplaint(
                complaintResponse.data?.data ?? complaintResponse.data
            );

            setHistory(
                historyResponse.data?.data ?? historyResponse.data
            );

        } catch (err) {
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

    const formatStatus = (status) => {
        return status
            ? status.replaceAll("_", " ")
            : "Not available";
    };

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

    const formatDate = (date) => {
        if (!date) return "Not available";

        return new Date(date).toLocaleString();
    };

    const hasCoordinates =
        complaint &&
        complaint.latitude !== null &&
        complaint.latitude !== undefined &&
        complaint.latitude !== "" &&
        complaint.longitude !== null &&
        complaint.longitude !== undefined &&
        complaint.longitude !== "" &&
        Number.isFinite(Number(complaint.latitude)) &&
        Number.isFinite(Number(complaint.longitude)) &&
        Number(complaint.latitude) >= -90 &&
        Number(complaint.latitude) <= 90 &&
        Number(complaint.longitude) >= -180 &&
        Number(complaint.longitude) <= 180;

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-gray-100">
                Loading complaint details...
            </div>
        );
    }

    if (error || !complaint) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center bg-gray-100 px-4">

                <p className="mb-5 text-center text-red-600">
                    {error || "Complaint not found."}
                </p>

                <button
                    onClick={() => navigate("/citizen/complaints")}
                    className="rounded-lg bg-green-700 px-5 py-3 text-white"
                >
                    Back to My Complaints
                </button>

            </div>
        );
    }

    return (
        <main className="min-h-screen bg-gray-100 px-4 py-8 md:px-8">

            <div className="mx-auto max-w-5xl">

                {/* Page Heading */}
                <div className="mb-8 flex flex-wrap items-center justify-between gap-4">

                    <div>
                        <h2 className="text-3xl font-bold text-gray-800">
                            Complaint Details
                        </h2>

                        <p className="mt-2 text-gray-600">
                            Complaint ID: #{complaint.id}
                        </p>
                    </div>

                    <button
                        onClick={fetchDetails}
                        disabled={loading}
                        className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
                    >
                        <RefreshCw size={18} />
                        Refresh
                    </button>

                </div>

                {/* Complaint Information */}
                <section className="mb-8 rounded-xl bg-white p-6 shadow-md">

                    <div className="mb-5 flex flex-wrap items-start justify-between gap-4">

                        <h3 className="text-2xl font-bold text-gray-800">
                            {complaint.title}
                        </h3>

                        <span
                            className={`rounded-full px-4 py-2 text-sm font-semibold ${getStatusStyle(complaint.status)}`}
                        >
                            {formatStatus(complaint.status)}
                        </span>

                    </div>

                    <p className="mb-6 leading-7 text-gray-600">
                        {complaint.description}
                    </p>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                        <div>
                            <p className="mb-1 text-sm text-gray-500">
                                Category
                            </p>

                            <p className="font-semibold">
                                {formatStatus(complaint.category)}
                            </p>
                        </div>

                        <div>
                            <p className="mb-1 text-sm text-gray-500">
                                Department
                            </p>

                            <p className="flex items-center gap-2 font-semibold">
                                <Building2 size={17} />
                                {complaint.departmentName || "Not assigned"}
                            </p>
                        </div>

                        <div>
                            <p className="mb-1 text-sm text-gray-500">
                                Location
                            </p>

                            <p className="flex items-center gap-2 font-semibold">
                                <MapPin size={17} />
                                {complaint.location || "Not provided"}
                            </p>
                        </div>

                        <div>
                            <p className="mb-1 text-sm text-gray-500">
                                Citizen
                            </p>

                            <p className="flex items-center gap-2 font-semibold">
                                <User size={17} />
                                {complaint.citizenName || "Not available"}
                            </p>
                        </div>

                        <div>
                            <p className="mb-1 text-sm text-gray-500">
                                Created At
                            </p>

                            <p className="flex items-center gap-2 font-semibold">
                                <Calendar size={17} />
                                {formatDate(complaint.createdAt)}
                            </p>
                        </div>

                        <div>
                            <p className="mb-1 text-sm text-gray-500">
                                Last Updated
                            </p>

                            <p className="flex items-center gap-2 font-semibold">
                                <Clock size={17} />
                                {formatDate(complaint.updatedAt)}
                            </p>
                        </div>

                    </div>

                    {/* Complaint Location Map */}
                    <div className="mt-8">

                        <h4 className="mb-3 flex items-center gap-2 text-xl font-bold text-gray-800">
                            <MapPin size={22} />
                            Complaint Location Map
                        </h4>

                        {hasCoordinates ? (

                            <>
                                <div className="mb-3 rounded-lg bg-gray-50 p-3 text-sm text-gray-700">

                                    <p>
                                        <strong>Latitude:</strong>{" "}
                                        {Number(complaint.latitude).toFixed(6)}
                                    </p>

                                    <p>
                                        <strong>Longitude:</strong>{" "}
                                        {Number(complaint.longitude).toFixed(6)}
                                    </p>

                                </div>

                                <MapContainer
                                    key={`${complaint.latitude}-${complaint.longitude}`}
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
                                            color: "#15803d",
                                            fillColor: "#22c55e",
                                            fillOpacity: 0.8
                                        }}
                                    >

                                        <Popup>
                                            <strong>
                                                {complaint.title}
                                            </strong>

                                            <br />

                                            Complaint #{complaint.id}

                                            <br />

                                            {complaint.location || "Reported location"}
                                        </Popup>

                                    </CircleMarker>

                                </MapContainer>

                                <p className="mt-2 text-sm text-gray-500">
                                    Map marker indicates the GPS coordinates reported with this complaint.
                                </p>
                            </>

                        ) : (

                            <div className="rounded-lg bg-yellow-50 p-5 text-yellow-800">
                                GPS coordinates are not available for this complaint.
                            </div>

                        )}

                    </div>

                    {/* Complaint Image */}
                    {complaint.imageUrl && (
                        <div className="mt-8">

                            <h4 className="mb-3 font-semibold">
                                Complaint Image
                            </h4>

                            <img
                                src={complaint.imageUrl}
                                alt="Complaint"
                                className="max-h-80 rounded-lg object-contain"
                            />

                        </div>
                    )}

                    {/* Admin Remarks */}
                    {complaint.adminRemarks && (
                        <div className="mt-6 rounded-lg bg-yellow-50 p-4">

                            <h4 className="mb-2 font-semibold text-gray-800">
                                Admin Remarks
                            </h4>

                            <p className="text-gray-700">
                                {complaint.adminRemarks}
                            </p>

                        </div>
                    )}

                </section>

                {/* Complaint History */}
                <section className="rounded-xl bg-white p-6 shadow-md">

                    <h3 className="mb-6 flex items-center gap-2 text-2xl font-bold text-gray-800">
                        <History size={25} />
                        Complaint Status History
                    </h3>

                    {history.length === 0 ? (

                        <p className="text-gray-500">
                            No status history is available yet.
                        </p>

                    ) : (

                        <div className="space-y-6">

                            {history.map((item) => (

                                <div
                                    key={item.id}
                                    className="border-l-4 border-green-600 pl-5"
                                >

                                    <div className="mb-2 flex flex-wrap items-center gap-2">

                                        <span
                                            className={`rounded-full px-3 py-1 text-sm font-semibold ${getStatusStyle(item.newStatus)}`}
                                        >
                                            {formatStatus(item.newStatus)}
                                        </span>

                                        <span className="text-sm text-gray-500">
                                            {formatDate(item.updatedAt)}
                                        </span>

                                    </div>

                                    <p className="text-sm text-gray-600">
                                        Previous status: {formatStatus(item.oldStatus)}
                                    </p>

                                    <p className="mt-2 text-gray-700">
                                        {item.remarks || "No remarks provided."}
                                    </p>

                                    <p className="mt-2 text-sm text-gray-500">
                                        Updated by: {item.updatedByName || "Not available"}
                                    </p>

                                </div>

                            ))}

                        </div>

                    )}

                </section>

            </div>

        </main>
    );
}

export default ComplaintDetails;
