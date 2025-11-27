import React, { useEffect, useState } from "react";
import axios from "axios";

const UserSearch = () => {
  const [inputId, setInputId] = useState(""); 
  const [userId, setUserId] = useState(null); 
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!userId) return; 

    const fetchUser = async () => {
      setLoading(true);
      setError("");
      setUser(null);

      try {
        const response = await axios.get(`https://dummyjson.com/users/${userId}`);
        setUser(response.data);
      } catch (err) {
        setError("User not found.");
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [userId]);

  const handleSearch = () => {
    if (inputId.trim() === "") {
      setError("Please enter a valid ID.");
      setUser(null);
      return;
    }
    setUserId(inputId.trim());
  };

  return (
    <div style={{ textAlign: "center", marginTop: "30px" }}>
      <h2>Search User by ID</h2>

      <div style={{ marginBottom: "15px" }}>
        <input
          type="number"
          placeholder="Enter User ID"
          value={inputId}
          onChange={(e) => setInputId(e.target.value)}
          style={{
            padding: "6px 10px",
            borderRadius: "6px",
            border: "1px solid gray",
            width: "150px",
            marginRight: "10px",
          }}
        />
        <button
          onClick={handleSearch}
          style={{
            padding: "6px 12px",
            borderRadius: "6px",
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            cursor: "pointer",
          }}
        >
          Search
        </button>
      </div>

      {/* Display states */}
      {loading && <h3>Loading...</h3>}
      {error && <h3 style={{ color: "red" }}>{error}</h3>}
      {user && (
        <div>
          <h3>User Found:</h3>
          <p><b>Name:</b> {user.firstName} {user.lastName}</p>
          <p><b>Age:</b> {user.age}</p>
          <p><b>Email:</b> {user.email}</p>
        </div>
      )}
    </div>
  );
};

export default UserSearch;
