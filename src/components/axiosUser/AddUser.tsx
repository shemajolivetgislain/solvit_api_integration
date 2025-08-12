// src/components/AddUser.tsx
import React, { useState } from "react";
import api from "../../app/api/api";
import type { NewUser } from "../../types/userType";

interface Props {
  onCreated: () => void; // notify parent to refresh list
}

const AddUser: React.FC<Props> = ({ onCreated }) => {
  // Local form state for new user
  const [form, setForm] = useState<NewUser>({
    username: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);

  // Generic input handler
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      /* 
        Axios automatically stringifies objects and sets Content-Type application/json
        So we can pass `form` directly.
      */
      const createRes = await api.post<{ id: number }>("/users", form);
      console.log("Create response (API may return only id):", createRes.data);

      // Many teaching APIs only return { id }, so we fetch the full created resource
      const newId = createRes.data.id;
      if (newId) {
        const fullRes = await api.get(`/users/${newId}`);
        console.log("Full user fetched after create:", fullRes.data);
      }

      // Tell parent to refresh the list
      onCreated();

      // Reset form
      setForm({ username: "", email: "", password: "" });

      // Feedback for students (in production use toasts instead of alert)
      alert("User created successfully");
    } catch (err) {
      console.error(err);
      alert("Failed to create user");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="text-lg font-semibold mb-3">Add User</h2>
      <form onSubmit={handleSubmit} className="space-y-2">
        <input
          name="username"
          value={form.username}
          onChange={handleChange}
          placeholder="Username"
          className="w-full border p-2 rounded"
          required
        />
        <input
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email"
          className="w-full border p-2 rounded"
          required
        />
        <input
          name="password"
          type="password"
          value={form.password}
          onChange={handleChange}
          placeholder="Password"
          className="w-full border p-2 rounded"
          required
        />
        <button
          type="submit"
          className="bg-green-500 text-white px-4 py-2 rounded"
          disabled={loading}
        >
          {loading ? "Adding..." : "Add User"}
        </button>
      </form>
    </div>
  );
};

export default AddUser;
