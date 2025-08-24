// src/components/CreateClient.jsx
import React, { useState, useEffect } from "react";
import Cookies from "js-cookie";
// import bcrypt from "bcryptjs";


export default function CreateClient({ open, onClose, onCreated }) {
    const initialFormState = {
        firstName: "",
        lastName: "",
        username: "",
        email: "",
        phone: "",
        password: "",
    };

    const [formData, setFormData] = useState(initialFormState);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // Reset form each time modal opens
    useEffect(() => {
        if (open) {
            setFormData(initialFormState);
            setError("");
        }
    }, [open]);

    if (!open) return null;

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const token = localStorage.getItem("token");
            console.log("Token used in createClient:", token);

            if (!token) {
                throw new Error("You are not authenticated");
            }

            const res = await fetch("http://localhost:4000/api/v1/user/create/client", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "authtoken": token,
                },
                body: JSON.stringify({ ...formData, role: "client" }),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.message || "Failed to create client");
            }

            onCreated(data); // notify parent
            onClose();       // close modal
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
            <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
                <h2 className="text-xl font-bold mb-4">Create Client</h2>
                {error && <p className="text-red-500 mb-2">{error}</p>}
                <form onSubmit={handleSubmit} className="space-y-3" autoComplete="off">
                    <input
                        type="text"
                        name="firstName"
                        placeholder="First Name"
                        value={formData.firstName}
                        onChange={handleChange}
                        className="w-full border px-3 py-2 rounded"
                        required
                        autoComplete="off"
                    />
                    <input
                        type="text"
                        name="lastName"
                        placeholder="Last Name"
                        value={formData.lastName}
                        onChange={handleChange}
                        className="w-full border px-3 py-2 rounded"
                        required
                        autoComplete="off"
                    />
                    <input
                        type="text"
                        name="username"
                        placeholder="Username"
                        value={formData.username}
                        onChange={handleChange}
                        className="w-full border px-3 py-2 rounded"
                        required
                        autoComplete="new-username"
                    />
                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full border px-3 py-2 rounded"
                        required
                        autoComplete="new-email"
                    />
                    <input
                        type="text"
                        name="phone"
                        placeholder="Phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full border px-3 py-2 rounded"
                        required
                        autoComplete="off"
                    />
                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={formData.password}
                        onChange={handleChange}
                        className="w-full border px-3 py-2 rounded"
                        required
                        autoComplete="new-password"
                    />

                    <div className="flex justify-end gap-2 mt-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 rounded bg-gray-300 hover:bg-gray-400"
                            disabled={loading}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
                            disabled={loading}
                        >
                            {loading ? "Creating..." : "Create"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
