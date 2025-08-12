// src/components/UserList.tsx
import React, { useEffect, useState } from "react";
import api from "../../app/api/api";
import type { User } from "../../types/userType";

interface Props {
  onSelectUser: (id: number | null) => void; // parent chooses which user to view
  refreshKey: number; // parent increments to tell component to re-fetch
}

const UserList: React.FC<Props> = ({ onSelectUser, refreshKey }) => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch users when component mounts or when refreshKey changes
  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);
      setError(null);
      try {
        // axios will parse JSON for us and put it into res.data
        const res = await api.get<User[]>("/users");
        setUsers(res.data);
      } catch (err) {
        console.error(err);
        setError("Failed to load users");
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, [refreshKey]);

  // Delete user by id
  const handleDelete = async (id: number) => {
    if (!confirm("Delete this user?")) return;
    try {
      await api.delete(`/users/${id}`);
      // Optimistic update locally so UI updates immediately
      setUsers((prev) => prev.filter((u) => u.id !== id));
      // No API guarantee of full response — UI should reflect deletion locally
    } catch (err) {
      console.error(err);
      alert("Failed to delete user");
    }
  };

  if (loading) return <p className="text-center p-4">Loading users...</p>;
  if (error) return <p className="text-center text-red-500 p-4">{error}</p>;

  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="text-lg font-semibold mb-3">Users</h2>
      <ul className="space-y-3">
        {users.map((user) => (
          <li
            key={user.id}
            className="flex justify-between items-center border-b pb-2"
          >
            <div>
              <div className="font-medium">{user.username}</div>
              <div className="text-sm text-gray-500">{user.email}</div>
            </div>
            <div className="space-x-2">
              <button
                onClick={() => onSelectUser(user.id)}
                className="px-3 py-1 bg-blue-500 text-white rounded"
              >
                Details
              </button>
              <button
                onClick={() => handleDelete(user.id)}
                className="px-3 py-1 bg-red-500 text-white rounded"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserList;
