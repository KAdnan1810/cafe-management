import React, { useState } from "react";
import api from "../services/api";

const Profile = ({ user, setUser }) => {
    const [form, setForm] = useState({
        custName: user.custName || "",
        emailId: user.emailId || "",
        contactNo: user.contactNo || "",
        custPassword: ""
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSave = async () => {
        try {
            const res = await api.put(`/customers/${user.id}`, form);

            // update user globally
            localStorage.setItem("cafeUser", JSON.stringify(res.data));
            setUser(res.data);

            alert("Profile updated successfully!");

        } catch (err) {
            console.error(err);
            alert("Failed to update profile");
        }
    };

    return (
        <div className="max-w-xl mx-auto p-8 bg-white rounded-xl shadow-lg mt-10">
            <h1 className="text-3xl font-bold mb-6">Your Profile</h1>

            <div className="space-y-4">

                <input
                    name="custName"
                    value={form.custName}
                    onChange={handleChange}
                    className="w-full border p-3 rounded"
                    placeholder="Full Name"
                />

                <input
                    name="emailId"
                    value={form.emailId}
                    onChange={handleChange}
                    className="w-full border p-3 rounded"
                    placeholder="Email Address"
                />

                <input
                    name="contactNo"
                    value={form.contactNo}
                    onChange={handleChange}
                    className="w-full border p-3 rounded"
                    placeholder="Contact Number"
                />

                <input
                    name="custPassword"
                    value={form.custPassword}
                    onChange={handleChange}
                    className="w-full border p-3 rounded"
                    placeholder="New Password (Optional)"
                    type="password"
                />

                <button
                    onClick={handleSave}
                    className="btn-primary w-full py-3 text-lg"
                >
                    Save Changes
                </button>

            </div>
        </div>
    );
};

export default Profile;
