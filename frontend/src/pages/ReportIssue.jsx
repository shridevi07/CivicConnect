
import { useState } from "react";
import {
    Send,
    MapPin,
    Image,
    X,
    LocateFixed
} from "lucide-react";
import api from "../services/api";

function ReportIssue() {

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        category: "",
        imageUrl: "",
        location: "",
        latitude: "",
        longitude: ""
    });

    const [selectedImage, setSelectedImage] = useState(null);
    const [imagePreview, setImagePreview] = useState("");

    const [loading, setLoading] = useState(false);
    const [locationLoading, setLocationLoading] = useState(false);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [locationMessage, setLocationMessage] = useState("");

    // Handle form inputs
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));
    };

    // Automatically detect GPS location
    const handleGetLocation = () => {
        setLocationMessage("");
        setError("");

        if (!navigator.geolocation) {
            setLocationMessage(
                "Geolocation is not supported by your browser."
            );
            return;
        }

        setLocationLoading(true);

        navigator.geolocation.getCurrentPosition(
            (position) => {
                const latitude = position.coords.latitude;
                const longitude = position.coords.longitude;

                setFormData((previous) => ({
                    ...previous,
                    latitude: latitude.toString(),
                    longitude: longitude.toString()
                }));

                setLocationMessage(
                    "Location detected successfully!"
                );

                setLocationLoading(false);
            },

            (error) => {
                let message = "Unable to detect your location.";

                if (error.code === error.PERMISSION_DENIED) {
                    message =
                        "Location permission denied. Please allow location access in your browser.";
                } else if (
                    error.code === error.POSITION_UNAVAILABLE
                ) {
                    message =
                        "Your current location is unavailable.";
                } else if (error.code === error.TIMEOUT) {
                    message =
                        "Location request timed out. Please try again.";
                }

                setLocationMessage(message);
                setLocationLoading(false);
            },

            {
                enableHighAccuracy: true,
                timeout: 15000,
                maximumAge: 0
            }
        );
    };

    // Handle image selection
    const handleImageChange = (e) => {
        const file = e.target.files?.[0];

        setError("");

        if (!file) return;

        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp"
        ];

        if (!allowedTypes.includes(file.type)) {
            setError(
                "Please select a JPG, PNG or WEBP image."
            );
            e.target.value = "";
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            setError("Image size must not exceed 5 MB.");
            e.target.value = "";
            return;
        }

        if (imagePreview) {
            URL.revokeObjectURL(imagePreview);
        }

        setSelectedImage(file);
        setImagePreview(URL.createObjectURL(file));
    };

    // Remove selected image
    const removeImage = () => {
        if (imagePreview) {
            URL.revokeObjectURL(imagePreview);
        }

        setSelectedImage(null);
        setImagePreview("");

        const input = document.getElementById("complaintImage");

        if (input) {
            input.value = "";
        }
    };

    // Submit complaint
    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");
        setLoading(true);

        try {
            let uploadedImageUrl = formData.imageUrl;

            // Upload image to Cloudinary
            if (selectedImage) {
                const imageData = new FormData();

                imageData.append("file", selectedImage);

                const uploadResponse = await api.post(
                    "/uploads/image",
                    imageData
                );

                uploadedImageUrl =
                    uploadResponse.data?.data;
            }

            // Prepare complaint data
            const requestData = {
                ...formData,
                imageUrl: uploadedImageUrl,

                latitude: formData.latitude === ""
                    ? null
                    : Number(formData.latitude),

                longitude: formData.longitude === ""
                    ? null
                    : Number(formData.longitude)
            };

            // Submit complaint to backend
            const response = await api.post(
                "/complaints",
                requestData
            );

            setSuccess(
                response.data?.message ||
                "Complaint submitted successfully!"
            );

            setFormData({
                title: "",
                description: "",
                category: "",
                imageUrl: "",
                location: "",
                latitude: "",
                longitude: ""
            });

            removeImage();
            setLocationMessage("");

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to submit complaint. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="min-h-screen bg-gray-100 px-4 py-8 md:px-8">

            <div className="mx-auto max-w-3xl">

                {/* Page Heading */}
                <div className="mb-8">

                    <h2 className="text-3xl font-bold text-gray-800">
                        Report a Civic Issue
                    </h2>

                    <p className="mt-2 text-gray-600">
                        Report a problem in your community so the
                        concerned department can take action.
                    </p>

                </div>

                <div className="rounded-xl bg-white p-6 shadow-md sm:p-8">

                    {/* Error message */}
                    {error && (
                        <div className="mb-5 rounded-lg bg-red-100 p-4 text-red-700">
                            {error}
                        </div>
                    )}

                    {/* Success message */}
                    {success && (
                        <div className="mb-5 rounded-lg bg-green-100 p-4 text-green-700">
                            {success}
                        </div>
                    )}

                    <form
                        onSubmit={handleSubmit}
                        className="space-y-5"
                    >

                        {/* Complaint title */}
                        <div>

                            <label className="mb-2 block font-semibold">
                                Complaint Title *
                            </label>

                            <input
                                type="text"
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                maxLength={150}
                                placeholder="Example: Large pothole near main road"
                                required
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-green-600 focus:outline-none"
                            />

                        </div>

                        {/* Category */}
                        <div>

                            <label className="mb-2 block font-semibold">
                                Complaint Category *
                            </label>

                            <select
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                required
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-green-600 focus:outline-none"
                            >
                                <option value="">
                                    Select a category
                                </option>

                                <option value="ROAD_DAMAGE">
                                    Road Damage
                                </option>

                                <option value="GARBAGE">
                                    Garbage Collection
                                </option>

                                <option value="WATER_LEAKAGE">
                                    Water Leakage
                                </option>

                                <option value="STREETLIGHT">
                                    Broken Streetlight
                                </option>

                                <option value="DRAINAGE">
                                    Drainage Problem
                                </option>

                                <option value="INFRASTRUCTURE">
                                    Infrastructure Damage
                                </option>

                                <option value="OTHER">
                                    Other
                                </option>

                            </select>

                        </div>

                        {/* Description */}
                        <div>

                            <label className="mb-2 block font-semibold">
                                Description *
                            </label>

                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                maxLength={2000}
                                rows={5}
                                required
                                placeholder="Describe the civic issue in detail..."
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-green-600 focus:outline-none"
                            />

                            <p className="mt-1 text-right text-sm text-gray-500">
                                {formData.description.length}/2000
                            </p>

                        </div>

                        {/* Image upload */}
                        <div>

                            <label className="mb-2 block font-semibold">
                                Upload Complaint Image (Optional)
                            </label>

                            <input
                                id="complaintImage"
                                type="file"
                                accept="image/jpeg,image/png,image/webp"
                                onChange={handleImageChange}
                                className="w-full rounded-lg border border-gray-300 p-3"
                            />

                            <p className="mt-1 text-sm text-gray-500">
                                JPG, PNG or WEBP. Maximum size: 5 MB.
                            </p>

                            {imagePreview && (
                                <div className="relative mt-4 inline-block">

                                    <img
                                        src={imagePreview}
                                        alt="Complaint preview"
                                        className="h-48 w-full rounded-lg border object-cover"
                                    />

                                    <button
                                        type="button"
                                        onClick={removeImage}
                                        className="absolute right-2 top-2 rounded-full bg-red-600 p-2 text-white"
                                        aria-label="Remove selected image"
                                    >
                                        <X size={18} />
                                    </button>

                                </div>
                            )}

                            <div className="mt-3">

                                <label className="mb-2 block text-sm font-semibold text-gray-600">
                                    Or enter an existing image URL (Optional)
                                </label>

                                <input
                                    type="url"
                                    name="imageUrl"
                                    value={formData.imageUrl}
                                    onChange={handleChange}
                                    placeholder="Enter an image URL"
                                    className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-green-600 focus:outline-none"
                                />

                            </div>

                        </div>

                        {/* Location */}
                        <div>

                            <label className="mb-2 flex items-center gap-2 font-semibold">
                                <MapPin size={18} />
                                Location (Optional)
                            </label>

                            <input
                                type="text"
                                name="location"
                                value={formData.location}
                                onChange={handleChange}
                                placeholder="Enter the issue location"
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-green-600 focus:outline-none"
                            />

                            {/* GPS button */}
                            <button
                                type="button"
                                onClick={handleGetLocation}
                                disabled={locationLoading}
                                className="mt-3 flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
                            >
                                <LocateFixed size={18} />

                                {locationLoading
                                    ? "Detecting Location..."
                                    : "Use My Current Location"
                                }
                            </button>

                            {/* Location message */}
                            {locationMessage && (
                                <p className="mt-2 text-sm text-blue-700">
                                    {locationMessage}
                                </p>
                            )}

                        </div>

                        {/* Latitude and longitude */}
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                            <div>

                                <label className="mb-2 block font-semibold">
                                    Latitude (Optional)
                                </label>

                                <input
                                    type="number"
                                    step="any"
                                    name="latitude"
                                    value={formData.latitude}
                                    onChange={handleChange}
                                    placeholder="Example: 16.7050"
                                    className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-green-600 focus:outline-none"
                                />

                            </div>

                            <div>

                                <label className="mb-2 block font-semibold">
                                    Longitude (Optional)
                                </label>

                                <input
                                    type="number"
                                    step="any"
                                    name="longitude"
                                    value={formData.longitude}
                                    onChange={handleChange}
                                    placeholder="Example: 74.2433"
                                    className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-green-600 focus:outline-none"
                                />

                            </div>

                        </div>

                        {/* Submit button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="flex w-full items-center justify-center gap-2 rounded-lg bg-green-700 py-3 font-semibold text-white hover:bg-green-800 disabled:opacity-60"
                        >

                            {loading ? (
                                "Uploading and submitting..."
                            ) : (
                                <>
                                    <Image size={18} />
                                    <Send size={18} />
                                    Submit Complaint
                                </>
                            )}

                        </button>

                    </form>

                </div>

            </div>

        </main>
    );
}

export default ReportIssue;
