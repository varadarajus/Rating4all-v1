import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Header from "./Header";

const API_URL = process.env.REACT_APP_API_URL;

const Admin = () => {
  const token = localStorage.getItem("token");

  const [activeView, setActiveView] = useState(null);
  const [users, setUsers] = useState([]);
  const [services, setServices] = useState([]);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [loadingServices, setLoadingServices] = useState(false);
  const [errorUsers, setErrorUsers] = useState("");
  const [errorServices, setErrorServices] = useState("");
  const [newSubservice, setNewSubservice] = useState({
    service_type: "",
    subservice_name: "",
    description: "",
    image: "",
    price: "",
  });

  useEffect(() => {
    if (activeView !== "users") return;

    const fetchUsers = async () => {
      setLoadingUsers(true);
      setErrorUsers("");

      try {
        const res = await fetch(`${API_URL}/api/users_info`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!res.ok) throw new Error("Failed to fetch users");

        const data = await res.json();
        setUsers(Array.isArray(data) ? data : []);
      } catch (err) {
        setErrorUsers(err.message);
      } finally {
        setLoadingUsers(false);
      }
    };

    fetchUsers();
  }, [activeView, token]);

  useEffect(() => {
    if (activeView !== "services") return;

    const fetchServices = async () => {
      setLoadingServices(true);
      setErrorServices("");

      try {
        const res = await fetch(`${API_URL}/api/get_subservice`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!res.ok) throw new Error("Failed to fetch services");

        const data = await res.json();
        if (Array.isArray(data)) setServices(data);
        else if (Array.isArray(data.data)) setServices(data.data);
        else if (Array.isArray(data.services)) setServices(data.services);
        else setServices([]);
      } catch (err) {
        setErrorServices(err.message);
        setServices([]);
      } finally {
        setLoadingServices(false);
      }
    };

    fetchServices();
  }, [activeView, token]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewSubservice((prev) => ({ ...prev, [name]: value }));
  };

  const addSubservice = async () => {
    try {
      const res = await fetch(`${API_URL}/api/add_subservice`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newSubservice),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Failed to add subservice");
        return;
      }

      alert("Subservice added successfully");
      setNewSubservice({
        service_type: "",
        subservice_name: "",
        description: "",
        image: "",
        price: "",
      });

      setActiveView("services");
    } catch {
      alert("Server error");
    }
  };

  const cellStyle = {
    border: "1px solid black",
    padding: "8px",
    textAlign: "center",
  };

  const cardStyle = {
    border: "1px solid #ccc",
    padding: "15px",
    marginBottom: "10px",
    borderRadius: "6px",
    display: "flex",
    flexDirection: "column",
    width: "30vw",
    margin: "10px",
    gap: "10px",
  };

  return (
    <div>
      <Header />
      <h2>Admin Dashboard</h2>

      <div style={{ display: "flex", gap: "15px", marginBottom: "20px" }}>
        <Link to="/admin/add-category">Add Category</Link>
        <button onClick={() => setActiveView("add")}>Add Service</button>
        <button onClick={() => setActiveView("services")}>View Services</button>
        <button onClick={() => setActiveView("users")}>Users Info</button>
      </div>

      {activeView === "add" && (
        <div style={cardStyle}>
          <h3>Add Subservice</h3>
          <input name="service_type" placeholder="Service Type" value={newSubservice.service_type} onChange={handleChange} />
          <input name="subservice_name" placeholder="Subservice Name" value={newSubservice.subservice_name} onChange={handleChange} />
          <input name="description" placeholder="Description" value={newSubservice.description} onChange={handleChange} />
          <input name="image" placeholder="Image URL" value={newSubservice.image} onChange={handleChange} />
          <input type="number" name="price" placeholder="Price" value={newSubservice.price} onChange={handleChange} />
          <button onClick={addSubservice}>Add</button>
        </div>
      )}

      {activeView === "users" && (
        <div>
          <h3>User Details</h3>
          {loadingUsers && <p>Loading...</p>}
          {errorUsers && <p style={{ color: "red" }}>{errorUsers}</p>}
          {!loadingUsers && !errorUsers && (
            <table style={{ borderCollapse: "collapse", width: "100%" }}>
              <thead>
                <tr>
                  <th style={cellStyle}>ID</th>
                  <th style={cellStyle}>Username</th>
                  <th style={cellStyle}>Email</th>
                  <th style={cellStyle}>Role</th>
                  <th style={cellStyle}>Added</th>
                  <th style={cellStyle}>Rated</th>
                  <th style={cellStyle}>Rating</th>
                </tr>
              </thead>
              <tbody>
                {users.length === 0 ? (
                  <tr>
                    <td colSpan="7" style={cellStyle}>No users found</td>
                  </tr>
                ) : (
                  users.map((u, i) => (
                    <tr key={i}>
                      <td style={cellStyle}>{u.user_id}</td>
                      <td style={cellStyle}>{u.username}</td>
                      <td style={cellStyle}>{u.email}</td>
                      <td style={cellStyle}>{u.role}</td>
                      <td style={cellStyle}>{u.added_entity || "-"}</td>
                      <td style={cellStyle}>{u.rated_entity || "-"}</td>
                      <td style={cellStyle}>{u.overall_rating ?? "-"}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          )}
        </div>
      )}

      {activeView === "services" && (
        <div>
          <h3>Services</h3>
          {loadingServices && <p>Loading services...</p>}
          {errorServices && <p style={{ color: "red" }}>{errorServices}</p>}
          {!loadingServices && !errorServices && (
            services.length === 0 ? (
              <p>No services found</p>
            ) : (
              services.map((s, i) => (
                <div key={i} style={cardStyle}>
                  <h4>{s.service_type} → {s.subservice_name}</h4>
                  <p>{s.description}</p>
                  <p>Image: {s.image || "N/A"}</p>
                  <strong>₹ {s.price}</strong>
                </div>
              ))
            )
          )}
        </div>
      )}
    </div>
  );
};

export default Admin;