// src/components/UserDetails.tsx
import React, { useEffect, useState } from "react";
import api from "../../app/api/api";
import type { User } from "../../types/userType";

interface Props {
  userId: number | null;
  onUpdated: () => void; // notify parent to refresh list
  onClose: () => void; // close details panel
}

const UserDetails: React.FC<Props> = ({ userId, onUpdated, onClose }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);

  // Fetch the user when userId changes
  useEffect(() => {
    if (!userId) {
      setUser(null);
      return;
    }
    const fetchUser = async () => {
      setLoading(true);
      try {
        const res = await api.get<User>(`/users/${userId}`);
        setUser(res.data);
      } catch (err) {
        console.error(err);
        alert("Failed to load user details");
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, [userId]);

  // Handle inputs for inline editing
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!user) return;
    setUser({ ...user, [e.target.name]: e.target.value } as User);
  };

  // Update the user with PUT (replace) or PATCH (partial). FakeStore expects PUT example.
  const handleUpdate = async () => {
    if (!user) return;
    setLoading(true);
    try {
      const res = await api.put<User>(`/users/${user.id}`, user);
      setUser(res.data);
      onUpdated(); // tell parent to refresh list
      alert("User updated");
    } catch (err) {
      console.error(err);
      alert("Failed to update user");
    } finally {
      setLoading(false);
    }
  };

  if (!userId) return null;
  if (loading && !user) return <div className="p-4">Loading details...</div>;
  if (!user) return null;

  return (
    <div className="bg-white p-4 rounded shadow">
      <div className="flex justify-between items-center mb-3">
        <h2 className="text-lg font-semibold">User Details</h2>
        <button onClick={onClose} className="text-sm text-gray-500">
          Close
        </button>
      </div>

      <label className="block text-sm text-gray-600">Username</label>
      <input
        name="username"
        value={user.username}
        onChange={handleChange}
        className="w-full border p-2 rounded mb-2"
      />

      <label className="block text-sm text-gray-600">Email</label>
      <input
        name="email"
        type="email"
        value={user.email}
        onChange={handleChange}
        className="w-full border p-2 rounded mb-2"
      />

      <label className="block text-sm text-gray-600">Password</label>
      <input
        name="password"
        type="password"
        value={user.password}
        onChange={handleChange}
        className="w-full border p-2 rounded mb-4"
      />

      <div className="flex gap-2">
        <button
          onClick={handleUpdate}
          className="bg-yellow-500 text-white px-4 py-2 rounded"
        >
          Update
        </button>
        <button
          onClick={() => {
            onClose();
          }}
          className="bg-gray-200 px-4 py-2 rounded"
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default UserDetails;
