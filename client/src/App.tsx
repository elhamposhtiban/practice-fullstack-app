import React, { useState, useEffect } from "react";
import axios from "axios";
import UserForm from "./components/UserForm";
import UserList from "./components/UserList";
import EditUserModal from "./components/EditUserModal";
import { User, UserFormData } from "./types";
import "./App.css";

const API_BASE_URL = "http://localhost:3001/api";

function App(): JSX.Element {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [editingUser, setEditingUser] = useState<User | null>(null);

  // Fetch users from API
  const fetchUsers = async (): Promise<void> => {
    try {
      setLoading(true);
      const response = await axios.get<User[]>(`${API_BASE_URL}/users`);
      setUsers(response.data);
      setError(null);
    } catch (err) {
      setError("Failed to fetch users. Make sure the server is running.");
      console.error("Error fetching users:", err);
    } finally {
      setLoading(false);
    }
  };

  // Add new user
  const addUser = async (userData: UserFormData): Promise<void> => {
    try {
      const response = await axios.post<User>(
        `${API_BASE_URL}/users`,
        userData
      );
      setUsers([...users, response.data]);
      setSuccess("User added successfully!");
      setError(null);
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      setError("Failed to add user");
      console.error("Error adding user:", err);
    }
  };

  // Update user
  const updateUser = async (
    userId: number,
    userData: UserFormData
  ): Promise<void> => {
    try {
      const response = await axios.put<User>(
        `${API_BASE_URL}/users/${userId}`,
        userData
      );
      setUsers(
        users.map((user) => (user.id === userId ? response.data : user))
      );
      setSuccess("User updated successfully!");
      setError(null);
      setEditingUser(null);
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      setError("Failed to update user");
      console.error("Error updating user:", err);
    }
  };

  // Delete user
  const deleteUser = async (userId: number): Promise<void> => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        await axios.delete(`${API_BASE_URL}/users/${userId}`);
        setUsers(users.filter((user) => user.id !== userId));
        setSuccess("User deleted successfully!");
        setError(null);
        setTimeout(() => setSuccess(null), 3000);
      } catch (err) {
        setError("Failed to delete user");
        console.error("Error deleting user:", err);
      }
    }
  };

  // Load users on component mount
  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="container">
      <div className="header">
        <h1>User Management System</h1>
        <p>Practice Fullstack Application - React + Express</p>
      </div>

      {error && <div className="error">{error}</div>}
      {success && <div className="success">{success}</div>}

      <UserForm onAddUser={addUser} />

      {loading ? (
        <div className="loading">Loading users...</div>
      ) : (
        <UserList
          users={users}
          onEditUser={setEditingUser}
          onDeleteUser={deleteUser}
        />
      )}

      {editingUser && (
        <EditUserModal
          user={editingUser}
          onUpdateUser={updateUser}
          onClose={() => setEditingUser(null)}
        />
      )}
    </div>
  );
}

export default App;
