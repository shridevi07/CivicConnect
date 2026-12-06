
import { useEffect, useState } from "react";
import api from "../services/api";
import {
    Building2,
    Plus,
    Pencil,
    Trash2,
    RefreshCw,
    X,
    CheckCircle,
    AlertCircle
} from "lucide-react";

function AdminDepartments() {
    const [departments, setDepartments] = useState([]);

    const [departmentName, setDepartmentName] = useState("");
    const [description, setDescription] = useState("");

    const [editingId, setEditingId] = useState(null);
    const [showForm, setShowForm] = useState(false);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const getData = (response) =>
        response.data?.data ?? response.data;

    // Fetch all departments
    const fetchDepartments = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get("/departments");
            const data = getData(response);

            setDepartments(Array.isArray(data) ? data : []);

        } catch (err) {
            console.error("Department loading failed:", err);

            setError(
                err.response?.data?.message ||
                "Unable to load departments."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDepartments();
    }, []);

    // Reset form
    const resetForm = () => {
        setDepartmentName("");
        setDescription("");
        setEditingId(null);
        setShowForm(false);
    };

    // Open add form
    const handleAdd = () => {
        resetForm();
        setError("");
        setMessage("");
        setShowForm(true);
    };

    // Open edit form
    const handleEdit = (department) => {
        setDepartmentName(department.departmentName || "");
        setDescription(department.description || "");
        setEditingId(department.id);

        setError("");
        setMessage("");
        setShowForm(true);
    };

    // Add or update department
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!departmentName.trim()) {
            setError("Please enter a department name.");
            return;
        }

        try {
            setSaving(true);
            setError("");
            setMessage("");

            const requestData = {
                departmentName: departmentName.trim(),
                description: description.trim()
            };

            if (editingId !== null) {
                await api.put(
                    `/departments/${editingId}`,
                    requestData
                );

                setMessage("Department updated successfully.");
            } else {
                await api.post("/departments", requestData);

                setMessage("Department added successfully.");
            }

            resetForm();
            await fetchDepartments();

        } catch (err) {
            console.error("Department save failed:", err);

            setError(
                err.response?.data?.message ||
                "Unable to save department."
            );
        } finally {
            setSaving(false);
        }
    };

    // Delete department
    const handleDelete = async (id, name) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${name}"?`
        );

        if (!confirmed) {
            return;
        }

        try {
            setError("");
            setMessage("");

            await api.delete(`/departments/${id}`);

            setMessage("Department deleted successfully.");

            await fetchDepartments();

        } catch (err) {
            console.error("Department deletion failed:", err);

            setError(
                err.response?.data?.message ||
                "Unable to delete department. It may be assigned to complaints."
            );
        }
    };

    return (
        <main className="p-6 md:p-8">

            {/* Page Heading */}
            <div className="flex flex-wrap justify-between items-center gap-4 mb-6">

                <div>
                    <h2 className="text-2xl font-bold text-gray-800">
                        Manage Departments
                    </h2>

                    <p className="text-gray-500 mt-1">
                        Add, update and manage civic departments.
                    </p>
                </div>

                <div className="flex gap-3">

                    <button
                        onClick={fetchDepartments}
                        className="flex items-center gap-2 bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700"
                    >
                        <RefreshCw size={18} />
                        Refresh
                    </button>

                    <button
                        onClick={handleAdd}
                        className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                    >
                        <Plus size={18} />
                        Add Department
                    </button>

                </div>
            </div>

            {/* Messages */}
            {message && (
                <div className="bg-green-50 text-green-700 p-4 rounded-lg mb-5 flex items-center gap-2">
                    <CheckCircle size={20} />
                    {message}
                </div>
            )}

            {error && (
                <div className="bg-red-50 text-red-700 p-4 rounded-lg mb-5 flex items-center gap-2">
                    <AlertCircle size={20} />
                    {error}
                </div>
            )}

            {/* Add/Edit Form */}
            {showForm && (
                <section className="bg-white rounded-xl shadow-sm p-6 mb-6">

                    <div className="flex justify-between items-center mb-5">

                        <h3 className="text-xl font-bold text-gray-800">
                            {editingId !== null
                                ? "Edit Department"
                                : "Add New Department"}
                        </h3>

                        <button
                            onClick={resetForm}
                            className="text-gray-500 hover:text-red-600"
                        >
                            <X size={22} />
                        </button>

                    </div>

                    <form onSubmit={handleSubmit}>

                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Department Name
                        </label>

                        <input
                            type="text"
                            value={departmentName}
                            onChange={(e) =>
                                setDepartmentName(e.target.value)
                            }
                            placeholder="Enter department name"
                            required
                            maxLength={100}
                            className="w-full border rounded-lg px-4 py-3 mb-4"
                        />

                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Description
                        </label>

                        <textarea
                            value={description}
                            onChange={(e) =>
                                setDescription(e.target.value)
                            }
                            placeholder="Enter department description"
                            rows={4}
                            maxLength={500}
                            className="w-full border rounded-lg px-4 py-3 mb-5"
                        />

                        <div className="flex gap-3">

                            <button
                                type="submit"
                                disabled={saving}
                                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50"
                            >
                                {saving
                                    ? "Saving..."
                                    : editingId !== null
                                        ? "Update Department"
                                        : "Save Department"}
                            </button>

                            <button
                                type="button"
                                onClick={resetForm}
                                className="bg-gray-200 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-300"
                            >
                                Cancel
                            </button>

                        </div>

                    </form>
                </section>
            )}

            {/* Department Count */}
            <section className="bg-white rounded-xl shadow-sm p-6 mb-6">

                <div className="flex items-center gap-3">

                    <Building2 className="text-blue-600" size={30} />

                    <div>
                        <p className="text-sm text-gray-500">
                            Total Departments
                        </p>

                        <p className="text-2xl font-bold text-gray-800">
                            {departments.length}
                        </p>
                    </div>

                </div>

            </section>

            {/* Department List */}
            {loading ? (
                <div className="bg-white rounded-xl p-10 text-center text-gray-600">
                    Loading departments...
                </div>
            ) : (
                <section className="bg-white rounded-xl shadow-sm overflow-x-auto">

                    <table className="w-full text-left">

                        <thead className="bg-gray-50 text-gray-600 text-sm">
                            <tr>
                                <th className="p-4">ID</th>
                                <th className="p-4">Department Name</th>
                                <th className="p-4">Description</th>
                                <th className="p-4">Actions</th>
                            </tr>
                        </thead>

                        <tbody>

                            {departments.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan="4"
                                        className="p-8 text-center text-gray-500"
                                    >
                                        No departments found.
                                    </td>
                                </tr>
                            ) : (
                                departments.map((department) => (
                                    <tr
                                        key={department.id}
                                        className="border-t border-gray-100 hover:bg-gray-50"
                                    >

                                        <td className="p-4">
                                            {department.id}
                                        </td>

                                        <td className="p-4 font-semibold text-gray-800">
                                            {department.departmentName}
                                        </td>

                                        <td className="p-4 text-gray-600">
                                            {department.description || "No description"}
                                        </td>

                                        <td className="p-4">

                                            <div className="flex items-center gap-3">

                                                <button
                                                    onClick={() =>
                                                        handleEdit(department)
                                                    }
                                                    className="flex items-center gap-1 text-blue-600 hover:text-blue-800"
                                                >
                                                    <Pencil size={17} />
                                                    Edit
                                                </button>

                                                <button
                                                    onClick={() =>
                                                        handleDelete(
                                                            department.id,
                                                            department.departmentName
                                                        )
                                                    }
                                                    className="flex items-center gap-1 text-red-600 hover:text-red-800"
                                                >
                                                    <Trash2 size={17} />
                                                    Delete
                                                </button>

                                            </div>

                                        </td>

                                    </tr>
                                ))
                            )}

                        </tbody>

                    </table>

                </section>
            )}

        </main>
    );
}

export default AdminDepartments;
