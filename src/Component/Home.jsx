import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";
import "./Home.css";

function Home() {
  const { user, token, isAuthenticated, getAllUsers, getUsers, deleteUser, logout } = useContext(AuthContext);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Fetch users from database
  useEffect(() => {
    if (token) {
      fetchUsers();
    }
  }, [token]);

  const fetchUsers = async () => {
    setLoading(true);
    setError("");
    // Use getAllUsers for admins, getUsers for regular users
    const result = user?.role === 'admin' ? await getAllUsers() : await getUsers();
    setLoading(false);
    
    if (result.success) {
      setUsers(result.data);
    } else {
      setError(result.message || "Failed to fetch users from database");
    }
  };

  const handleDeleteUser = async (userId) => {
    if (!window.confirm("Are you sure you want to delete this user?")) {
      return;
    }

    setError("");
    setSuccess("");
    const result = await deleteUser(userId);
    
    if (result.success) {
      setSuccess("User deleted successfully");
      fetchUsers(); // Refresh the list from database
    } else {
      setError(result.message || "Failed to delete user");
    }
  };

  const handleLogout = () => {
    logout();
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <main className="home">
      <section className="hero">
        <div className="hero-overlay" />
        <h1>Welcome to Gardent TVET School</h1>
        <p>
          Empowering the next generation with quality technical and vocational education. 
          At Gardent TVET School, we provide practical skills, modern facilities, and dedicated instructors 
          to help you succeed in your career and contribute to community development.
        </p>
        <button>Get Started</button>
      </section>

      <section className="campus-highlight">
        <div className="container">
          {/* image removed -- using styled background instead */}
        </div>
      </section>

      <section className="features">
        <h2>Why Choose Gardent TVET School?</h2>
        <div className="feature-cards">
          <div className="feature-card">
            <h3>Practical Training</h3>
            <p>
              Learn hands-on skills that prepare you for real-world careers in industry and technology.
            </p>
          </div>
          <div className="feature-card">
            <h3>Expert Instructors</h3>
            <p>
              Our teachers are experienced professionals committed to guiding you every step of the way.
            </p>
          </div>
          <div className="feature-card">
            <h3>Modern Facilities</h3>
            <p>
              State-of-the-art workshops and classrooms designed for effective learning and innovation.
            </p>
          </div>
        </div>
      </section>

      {/* User Management Section - Visible to all authenticated users */}
      {isAuthenticated && (
        <section className="user-management">
          <div className="container">
            <h2>User Management</h2>
            <p className="user-info">Logged in as: <strong>{user?.name}</strong> ({user?.role})</p>
            
            <div className="user-actions">
              <button onClick={fetchUsers} className="refresh-btn" disabled={loading}>
                {loading ? "Loading..." : "Refresh Users"}
              </button>
              <button onClick={handleLogout} className="logout-btn">
                Logout
              </button>
            </div>

            {error && <div className="auth-error">{error}</div>}
            {success && <div className="auth-info">{success}</div>}

            {users.length > 0 ? (
              <div className="table-container">
                <table className="user-table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Role</th>
                      <th>Created At</th>
                      {user?.role === 'admin' && <th>Actions</th>}
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((u) => (
                      <tr key={u.id}>
                        <td>{u.id}</td>
                        <td>{u.name}</td>
                        <td>{u.email}</td>
                        <td>
                          <span className={`role-badge ${u.role}`}>
                            {u.role}
                          </span>
                        </td>
                        <td>{formatDate(u.created_at)}</td>
                        {user?.role === 'admin' && (
                          <td>
                            {u.id !== user?.id && (
                              <button 
                                onClick={() => handleDeleteUser(u.id)} 
                                className="delete-btn"
                              >
                                Delete
                              </button>
                            )}
                          </td>
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="no-users">No users found in database. Please refresh to load users.</p>
            )}
          </div>
        </section>
      )}

      <section className="call-to-action">
        <h2>Start Your Journey with Us Today</h2>
        <p>
          Join Gardent TVET School and gain the skills, confidence, and opportunities to shape your future.
        </p>
        <button>Apply Now</button>
      </section>
    </main>
  );
}

export default Home;
