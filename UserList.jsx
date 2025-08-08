import React, { useEffect, useState } from "react";
import "../Components/UserList.css"; // Correct path to the CSS file

const UserList = () => {
  const [users, setUsers] = useState([]); // State to store user data
  const [loading, setLoading] = useState(true); // Loading state
  const [error, setError] = useState(null); // Error state

  // Fetch users from backend
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/users"); // Adjust the URL to match your backend
        if (!response.ok) {
          throw new Error("Failed to fetch users");
        }
        const data = await response.json();
        setUsers(data); // Set fetched users in state
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false); // Set loading to false after data fetch
      }
    };

    fetchUsers();
  }, []);

  if (loading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  return (
    <div className="user-list">
      <h2>User List</h2>
      <ul>
        {users.map((user, index) => (
          <li key={index}>
            <strong>Email:</strong> {user.email} <br />
            <strong>Password:</strong> {user.password}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserList;
