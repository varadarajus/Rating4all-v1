import React, { useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";
import { useNavigate, Link } from "react-router-dom";
import Header from "./Header";
import AddEntity from "./AddEntity";
import GigworkersDetails from "./GigworkersDetails";

const API_URL = process.env.REACT_APP_API_URL;

const Profile = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [user, setUser] = useState(null);
  const [entities, setEntities] = useState([]);
  const [itemsByEntity, setItemsByEntity] = useState({});
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);

  const [activeView, setActiveView] = useState("profile");

  useEffect(() => {
    if (!token) return;
    try {
      setUser(jwtDecode(token));
    } catch {
      localStorage.clear();
      navigate("/login");
    }
  }, [token, navigate]);

  useEffect(() => {
    if (!token || !user?.id) return;

    setLoading(true);
    fetch(`${API_URL}/api/entities`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(res => res.json())
      .then(data => setEntities(data))
      .finally(() => setLoading(false));
  }, [token, user?.id]);

  useEffect(() => {
    if (!token) return;

    fetch(`${API_URL}/api/gigworker/me`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(res => res.json())
      .then(setService)
      .catch(() => {});
  }, [token]);

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  const fetchItems = async (entityId) => {
    const res = await fetch(
      `${API_URL}/api/items/${entityId}`,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    const data = await res.json();
    setItemsByEntity(prev => ({ ...prev, [entityId]: data }));
  };

  const deleteEntity = async (id) => {
    if (!window.confirm("Delete entity?")) return;
    await fetch(`${API_URL}/api/delete-entity/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    setEntities(prev => prev.filter(e => e.entity_id !== id));
  };

  if (!token) return <p style={{ textAlign: "center" }}>Please login</p>;
  if (loading) return <p style={{ textAlign: "center" }}>Loading...</p>;

  return (
    <div>
      <Header />

      <div style={{ display: "flex", minHeight: "80vh" }}>
        
        <div style={{
          width: "230px",
          background: "#0f172a",
          color: "white",
          padding: "15px",
          display: "flex",
          flexDirection: "column",
          gap: "10px"
        }}>
          <h3>Dashboard</h3>

          <button style={btn} onClick={() => setActiveView("profile")}>Profile</button>
          <button style={btn} onClick={() => setActiveView("addEntity")}>Add Entity</button>
          <button style={btn} onClick={() => setActiveView("entities")}>Entity Details</button>
          <button style={btn} onClick={() => setActiveView("addService")}>Add Service</button>
          <button style={btn} onClick={() => setActiveView("serviceList")}>Service List</button>
          <button style={btn} onClick={() => setActiveView("history")}>History</button>
          <button style={btn} onClick={() => setActiveView("coupons")}>Coupons</button>

          <button
            style={{ ...btn, background: "#dc2626" }}
            onClick={logout}
          >
            Logout
          </button>
        </div>

        <div style={{ flex: 1, padding: "20px" }}>
          {activeView === "profile" && user && (
            <div>
              <h2>User Profile</h2>
              <p>Name: {user.username}</p>
              <p>Email: {user.email}</p>
              <p>Role: {user.role}</p>
            </div>
          )}

          {activeView === "addEntity" && <AddEntity />}

          {activeView === "entities" && (
            <div>
              <h2>Your Entities</h2>

              {entities
                .filter(e => e.user_id === user.id)
                .map(entity => (
                  <div key={entity.entity_id} style={card}>
                    <h4>{entity.entity_name}</h4>

                    <Link to={`/${entity.subcategory_name}/${entity.entity_name}`}>
                      View Entity
                    </Link>

                    <div style={{ display: "flex", gap: "10px", margin: "10px 0" }}>
                      <button onClick={() => fetchItems(entity.entity_id)}>View Items</button>
                      <Link to={`/add-items-to-entity/${entity.entity_id}`}>Add Item</Link>
                      <button onClick={() => deleteEntity(entity.entity_id)}>Delete</button>
                    </div>

                    {itemsByEntity[entity.entity_id]?.map(item => (
                      <div key={item.item_id} style={{ display: "flex", gap: "10px" }}>
                        <img src={item.image_url} alt="" width="80" height="80" />
                        <div>
                          <p>{item.item_name}</p>
                          <p>{item.price} {item.unit}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ))}
            </div>
          )}

          {activeView === "addService" && <GigworkersDetails />}

          {activeView === "serviceList" && service && (
            <div style={card}>
              <h3>Service Details</h3>
              <p>Skill: {service.skill_type}</p>
              <p>Experience: {service.experience_years}</p>
              <p>Contact: {service.contact_info}</p>
              <button onClick={() => navigate("/gigworkersdetails")}>Edit</button>
            </div>
          )}

          {activeView === "history" && <p>History coming soon</p>}
          {activeView === "coupons" && <p>Coupons coming soon</p>}
        </div>
      </div>
    </div>
  );
};

const btn = {
  padding: "8px",
  background: "none",
  color: "white",
  border: "1px solid #334155",
  cursor: "pointer",
  textAlign: "left"
};

const card = {
  border: "1px solid #ccc",
  padding: "15px",
  marginBottom: "15px"
};

export default Profile;