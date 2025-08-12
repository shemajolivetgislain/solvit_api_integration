// src/components/UserDetails.tsx
import { useEffect, useState } from "react";

interface User {
  id: number;
  username: string;
  email: string;
  password: string;
}

interface Props {
  userId: number | null;
}

export default function UserDetails({ userId }: Props) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    if (userId) {
      fetch(`https://fakestoreapi.com/users/${userId}`)
        .then((res) => res.json())
        .then((data) => setUser(data));
    }
  }, [userId]);

  if (!userId) return null;
  if (!user) return <p className="mt-4 text-center">Loading user...</p>;

  const handleUpdate = () => {
    fetch(`https://fakestoreapi.com/users/${user.id}`, {
      method: "PUT",
      body: JSON.stringify({
        ...user,
        username: user.username + " Updated",
      }),
      headers: { "Content-Type": "application/json" },
    })
      .then((res) => res.json())
      .then((data) => {
        alert("User updated!");
        setUser(data);
      });
  };

  return (
    <div className="bg-white p-4 rounded shadow mt-4">
      <h2 className="text-xl font-bold mb-4">User Details</h2>
      <p>
        <strong>Username:</strong> {user.username}
      </p>
      <p>
        <strong>Email:</strong> {user.email}
      </p>
      <p>
        <strong>Password:</strong> {user.password}
      </p>

      <button
        onClick={handleUpdate}
        className="mt-3 bg-yellow-500 text-white px-4 py-2 rounded"
      >
        Update User
      </button>
    </div>
  );
}
