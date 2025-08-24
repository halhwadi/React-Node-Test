// src/Pages/Users/CreateClient.jsx
import React, { useState } from "react";

const CreateClient = ({ open, setOpen }) => {
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        username: "",
        email: "",
        phone: "",
        password: "",
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch("http://localhost:4000/api/users/create/client", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            if (!res.ok) throw new Error("Failed to create client");
            alert("Client created successfully!");
            setOpen(false);
            setFormData({ firstName: "", lastName: "", username: "", email: "", phone: "", password: "" });
        } catch (err) {
            alert(err.message);
        }
    };

    if (!open) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
            <div className="bg-white p-6 rounded w-[400px]">
                <h2 className="text-xl font-bold mb-4">Create Client</h2>
                <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                    {["firstName", "lastName", "username", "email", "phone", "password"].map((field) => (
                        <input
                            key={field}
                            type={field === "password" ? "password" : "text"}
                            name={field}
                            placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                            value={formData[field]}
                            onChange={handleChange}
                            className="w-full border px-3 py-2 rounded"
                            required
                        />
                    ))}
                    <div className="flex justify-end gap-2 mt-3">
                        <button type="button" onClick={() => setOpen(false)} className="px-4 py-2 bg-gray-300 rounded">
                            Cancel
                        </button>
                        <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">
                            Create
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreateClient;
