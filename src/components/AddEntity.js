import React, { useState, useEffect } from "react";
import { jwtDecode } from "jwt-decode";
const API_URL = process.env.REACT_APP_API_URL;

const AddEntity = () => {
  const token = localStorage.getItem("token");

  const [userDetails, setUserDetails] = useState(null);
  const [entity, setEntity] = useState(null);

  const [formData, setFormData] = useState({
    category_name: "",
    subcategory_name: "",
    entity_name: "",
    logo_url: "",
    description: "",
    location: "",
    website: "",
    phone: "",
    email: "",
    established_date: "",
    image_url: "",
    timings: "",
    services: "",
    price_details: "",
  });

  const [message, setMessage] = useState("");
  const [categories, setCategories] = useState([]);
  const [subcategories, setSubcategories] = useState([]);

  useEffect(() => {
    if (!token) return;

    try {
      const decoded = jwtDecode(token);
      setUserDetails(decoded);
    } catch {
      localStorage.removeItem("token");
    }
  }, [token]);

  useEffect(() => {
    if (!userDetails?.id) return;

    const fetchEntity = async () => {
      const res = await fetch(`${API_URL}/api/entities`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();

      const userEntity = data.find(e => e.user_id === userDetails.id);
      if (userEntity) {
        setEntity(userEntity);
        setFormData(userEntity);
      }
    };

    fetchEntity();
  }, [userDetails, token]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
      ...(name === "category_name" ? { subcategory_name: "" } : {})
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const url = entity
      ? `${API_URL}/api/update-entity/${entity.entity_id}`
      : `${API_URL}/api/add-entity`;

    const res = await fetch(url, {
      method: entity ? "PUT" : "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(formData),
    });

    const result = await res.json();
    setMessage(result.message || "Saved successfully");
  };

  useEffect(() => {
    fetch(`${API_URL}/api/categories`)
      .then(res => res.json())
      .then(setCategories)
      .catch(console.error);
  }, []);

  useEffect(() => {
    if (!formData.category_name) return;

    fetch(`${API_URL}/api/subcategories/${formData.category_name}`)
      .then(res => res.json())
      .then(setSubcategories)
      .catch(console.error);
  }, [formData.category_name]);

  const getLiveLocation = async () => {
    if (!navigator.geolocation) {
      alert("Please enable live location");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const lat = position.coords.latitude.toFixed(6);
        const long = position.coords.longitude.toFixed(6);
        const coords = { lat, long };

        await fetch(`${API_URL}/api/entity_location`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify(coords)
        });
      },
      () => alert("Location permission denied"),
      { enableHighAccuracy: true }
    );
  };

  return (
    <div>
      <h2 style={{ marginTop: "20px" }}>{entity ? "Update Entity" : "Add Entity"}</h2>
      <button onClick={getLiveLocation}>GetLocation</button>
      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          maxWidth: "400px",
          gap: "10px",
          padding: "15px",
          margin: "0 auto",
          border: "1px solid #ddd",
          borderRadius: "8px",
          boxShadow: "0 0 10px rgba(0,0,0,0.1)"
        }}
      >
        <select
          name="category_name"
          value={formData.category_name}
          onChange={handleChange}
          required
          style={{ height: "40px", fontSize: "16px" }}
        >
          <option value="" disabled>Select Category</option>
          {categories.map((category) => (
            <option key={category.id} value={category.category_name}>
              {category.category_name}
            </option>
          ))}
        </select>

        <select
          name="subcategory_name"
          value={formData.subcategory_name}
          onChange={handleChange}
          required
          disabled={!formData.category_name}
          style={{ height: "40px", fontSize: "16px" }}
        >
          <option value="" disabled>Select Subcategory</option>
          {subcategories.map((subcategory) => (
            <option key={subcategory.id} value={subcategory.subcategory_name}>
              {subcategory.subcategory_name}
            </option>
          ))}
        </select>

        <input name="entity_name" value={formData.entity_name} placeholder="Entity Name" onChange={handleChange} required style={{ height: "40px", fontSize: "16px" }} />
        <input name="logo_url" value={formData.logo_url} placeholder="Logo URL" onChange={handleChange} style={{ height: "40px", fontSize: "16px" }} />
        <textarea name="description" value={formData.description} placeholder="Description" onChange={handleChange} style={{ height: "40px", fontSize: "16px" }} />
        <input name="location" value={formData.location} placeholder="Address" onChange={handleChange} style={{ height: "40px", fontSize: "16px" }} />
        <input name="website" type="url" value={formData.website} placeholder="Website URL" onChange={handleChange} style={{ height: "40px", fontSize: "16px" }} />
        <input name="phone" type="tel" value={formData.phone} placeholder="Contact Number" onChange={handleChange} style={{ height: "40px", fontSize: "16px" }} />
        <input name="email" type="email" value={formData.email} placeholder="Email Address" onChange={handleChange} style={{ height: "40px", fontSize: "16px" }} />
        <label>Established Date</label>
        <input name="established_date" value={formData.established_date} type="date" onChange={handleChange} style={{ height: "40px", fontSize: "16px" }} />
        <input name="image_url" value={formData.image_url} placeholder="Image URL" onChange={handleChange} style={{ height: "40px", fontSize: "16px" }} />
        <input name="timings" value={formData.timings} placeholder="Timings" onChange={handleChange} style={{ height: "40px", fontSize: "16px" }} />
        <input name="services" value={formData.services} placeholder="Provided Services (comma separated)" onChange={handleChange} style={{ height: "40px", fontSize: "16px" }} />
        <input name="price_details" value={formData.price_details} placeholder="Price Details" onChange={handleChange} style={{ height: "40px", fontSize: "16px" }} />

        <button type="submit" style={{ height: "40px", fontSize: "16px" }}>
          {entity ? "Update Entity" : "Add Entity"}
        </button>
      </form>

      {message && <p>{message}</p>}
    </div>
  );
};

export default AddEntity;