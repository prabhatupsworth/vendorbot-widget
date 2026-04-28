// src/components/Form.jsx
import { useState } from "react";

export default function Form({ projectId, apiUrl, token }) {
    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: ""
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        await fetch(`${apiUrl}/lead`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify({ ...form, projectId })
        });

        alert("Submitted!");
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                name="name"
                placeholder="Name"
                className="widget-input"
                onChange={handleChange}
            />
            <input
                name="email"
                placeholder="Email"
                className="widget-input"
                onChange={handleChange}
            />
            <input
                name="phone"
                placeholder="Phone"
                className="widget-input"
                onChange={handleChange}
            />
            <button className="widget-button">Submit</button>
        </form>
    );
}