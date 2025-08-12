// src/hooks/useUsers.ts
import { useState, useEffect } from "react";
import axios, { AxiosError } from "axios";
import type { User } from "../types/userType";

const API_URL = "https://fakestoreapi.com/users";

export function useUsers() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Helper for Axios requests
  const request = async <T>(promise: Promise<{ data: T }>): Promise<T> => {
    setLoading(true);
    setError(null);
    try {
      const response = await promise;
      return response.data;
    } catch (err) {
      const axiosError = err as AxiosError;
      setError(axiosError.message || "An error occurred");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // GET all users
  const fetchUsers = async () => {
    const data = await request<User[]>(axios.get(API_URL));
    setUsers(data);
  };

  // GET single user
  const getUser = async (id: number) => {
    return await request<User>(axios.get(`${API_URL}/${id}`));
  };

  // CREATE new user
  const createUser = async (user: Omit<User, "id">) => {
    const newUser = await request<User>(axios.post(API_URL, user));
    setUsers((prev) => [...prev, newUser]);
  };

  // UPDATE existing user
  const updateUser = async (id: number, updates: Partial<User>) => {
    const updated = await request<User>(axios.put(`${API_URL}/${id}`, updates));
    setUsers((prev) => prev.map((u) => (u.id === id ? updated : u)));
  };

  // DELETE user
  const deleteUser = async (id: number) => {
    await request(axios.delete(`${API_URL}/${id}`));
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
