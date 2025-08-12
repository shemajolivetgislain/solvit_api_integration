// src/hooks/useUsers.ts
import { useState, useEffect } from "react";
import type { User } from "../types/userType";

const API_URL = "https://fakestoreapi.com/users";

export function useUsers() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Helper to manage fetch requests
  const request = async (url: string, options?: RequestInit) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(url, {
        headers: { "Content-Type": "application/json" },
        ...options,
      });
      if (!res.ok) throw new Error("Fetch error " + res.status);
      return (await res.json()) as any;
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // GET all users
  const fetchUsers = async () => setUsers(await request(API_URL));

  // GET single user
  const getUser = async (id: number) => await request(`${API_URL}/${id}`);

  // CREATE new user
  const createUser = async (user: Omit<User, "id">) => {
    const newUser = await request(API_URL, {
      method: "POST",
      body: JSON.stringify(user),
    });
    setUsers((prev) => [...prev, newUser]);
  };

  // UPDATE existing user
  const updateUser = async (id: number, updates: Partial<User>) => {
    const updated = await request(`${API_URL}/${id}`, {
      method: "PUT",
      body: JSON.stringify(updates),
    });
    setUsers((prev) => prev.map((u) => (u.id === id ? updated : u)));
  };

  // DELETE user
  const deleteUser = async (id: number) => {
    await request(`${API_URL}/${id}`, { method: "DELETE" });
    setUsers((prev) => prev.filter((u) => u.id !== id));
  };

  // Load users on mount
  useEffect(() => {
    fetchUsers();
  }, []);

  return {
    users,
    loading,
    error,
    fetchUsers,
    getUser,
    createUser,
    updateUser,
    deleteUser,
  };
}
