import { useEffect, useState } from "react";
// import axios from "axios";

export default function ApIIntegration() {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
      );
      if (!response.ok) throw new Error("Failed to fetch data");

      const data = await response.json();

      setUsers(data);
      setFilteredUsers(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // 🔍 Search filter
  useEffect(() => {
    const result = users.filter((user) =>
      user.name.toLowerCase().includes(search.toLowerCase())
    );
    setFilteredUsers(result);
  }, [search, users]);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial", overflowY: "auto", maxHeight: "200px" }}>
      <h1>User List</h1>

      {/* 🔍 Search */}
      <input
        type="text"
        placeholder="Search users..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ padding: "8px", marginBottom: "20px", width: "250px" }}
      />

      {/* ⏳ Loading */}
      {loading && <p>Loading users...</p>}

      {/* ❌ Error */}
      {error && <p style={{ color: "red" }}>Error: {error}</p>}

      {/* ✅ Data */}
      {!loading && !error && (
        <ul>
          {filteredUsers.map((user) => (
            <li key={user.id} style={{ marginBottom: "10px" }}>
              <strong>{user.name}</strong> <br />
              <small>{user.email}</small>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}