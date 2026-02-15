import { useState, useEffect, useContext } from "react";
import { AuthContext } from "./AuthContext";
import "./AdminDashboard.css";

function AdminDashboard() {
  const { getAllUsers, deleteUser, updateUserRole, user } = useContext(AuthContext);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    const result = await getAllUsers();
    if (result.success) {
      setUsers(result.data);
    } else {
      setError(result.message || "Failed to fetch users");
    }
    setLoading(false);
  };

  const handleDeleteUser = async (userId) => {
    if (!window.confirm("Are you sure you want to delete this user?")) {
      return;
    }

    const result = await deleteUser(userId);
    if (result.success) {
      setSuccess("User deleted successfully");
      setUsers(users.filter((u) => u.id !== userId));
      setTimeout(() => setSuccess(""), 3000);
    } else {
      setError(result.message || "Failed to delete user");
      setTimeout(() => setError(""), 3000);
    }
  };

  const handlePromoteUser = async (userId, newRole) => {
    const result = await updateUserRole(userId, newRole);
    if (result.success) {
      setSuccess(result.message);
      // Update the user in the local state
      setUsers(users.map(u => 
        u.id === userId ? { ...u, role: newRole } : u
      ));
      setTimeout(() => setSuccess(""), 3000);
    } else {
      setError(result.message || "Failed to update user role");
      setTimeout(() => setError(""), 3000);
    }
  };

  const getRoleBadge = (role) => {
    return role === "admin" ? (
      <span className="role-badge admin">Admin</span>
    ) : (
      <span className="role-badge user">User</span>
    );
  };

  if (user?.role !== "admin") {
    return (
      <div className="auth-container">
        <div className="auth-box">
          <h2>Access Denied</h2>
          <p className="error-message">Admin privileges required.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-dashboard">
      <div className="admin-header">
        <h1>Admin Dashboard</h1>
        <p>Welcome, {user?.name}!</p>
      </div>

      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}

      <div className="users-table-container">
        <h2>User Management</h2>
        
        {loading ? (
          <div className="loading">Loading users...</div>
        ) : users.length === 0 ? (
          <div className="no-users">No users found.</div>
        ) : (
          <table className="users-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Created At</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id}>
                  <td>{u.id}</td>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>{getRoleBadge(u.role)}</td>
                  <td>{new Date(u.created_at).toLocaleDateString()}</td>
                  <td>
                    {u.id !== user?.id && (
                      <div className="action-buttons">
                        {u.role === "user" ? (
                          <button
                            className="promote-btn"
                            onClick={() => handlePromoteUser(u.id, "admin")}
                          >
                            Promote to Admin
                          </button>
                        ) : u.role === "admin" ? (
                          <button
                            className="demote-btn"
                            onClick={() => handlePromoteUser(u.id, "user")}
                          >
                            Demote to User
                          </button>
                        ) : null}
                        {u.role !== "admin" && (
                          <button
                            className="delete-btn"
                            onClick={() => handleDeleteUser(u.id)}
                          >
                            Delete
                          </button>
                        )}
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;
