// src/components/UserList.tsx
import { useEffect, useState } from "react";

interface User {
  id: number;
  username: string;
  email: string;
  password: string;
}

interface UserListProps {
  onSelectUser: (id: number) => void; // function from parent to open details
}

export default function UserList({ onSelectUser }: UserListProps) {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch all users when component loads
  useEffect(() => {
    fetch("https://fakestoreapi.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setLoading(false);
      });
  }, []);

  // Delete a user
  const handleDelete = (id: number) => {
    fetch(`https://fakestoreapi.com/users/${id}`, {
      method: "DELETE",
    }).then(() => {
      setUsers(users.filter((u) => u.id !== id));
    });
  };

  if (loading) return <p className="text-center">Loading...</p>;

  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="text-xl font-bold mb-4">User List</h2>
      <ul className="space-y-3">
        {users.map((user) => (
          <li
            key={user.id}
            className="flex justify-between items-center border-b pb-2"
          >
            <div>
              <p className="font-semibold">{user.username}</p>
              <p className="text-sm text-gray-500">{user.email}</p>
            </div>
            <div className="space-x-2">
              <button
                onClick={() => onSelectUser(user.id)}
                className="bg-blue-500 text-white px-3 py-1 rounded"
              >
                Details
              </button>
              <button
                onClick={() => handleDelete(user.id)}
                className="bg-red-500 text-white px-3 py-1 rounded"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
