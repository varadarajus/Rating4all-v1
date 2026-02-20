import React, { useEffect, useState } from "react";
import Header from "./Header";

const API_URL = process.env.REACT_APP_API_URL;

const Getservices = () => {
  const [services, setServices] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [error, setError] = useState("");

  const categories = [
    "ALL",
    "Delivery Items",
    "Ride Share",
    "Electrician",
    "Carpenter",
    "Room Cleaner / Decoration",
    "Vehicle Mechanic",
    "Plumber",
  ];

  // 🔹 Fetch services from API
  const getService = async () => {
    try {
      const response = await fetch(`${API_URL}/api/get_subservice`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      if (!response.ok) throw new Error("Failed to fetch services");

      const data = await response.json();
      setServices(data || []);
    } catch (err) {
      setError(err.message || "Something went wrong");
    }
  };

  useEffect(() => {
    getService();
  }, []);

  // 🔹 Filter services based on selected category
  const filteredServices =
    selectedCategory === "ALL"
      ? services
      : services.filter((service) => service.service_type === selectedCategory);

  // 🔹 Add service to cart (user-based)
  const servicetocart = async (addsubservice_id) => {
    try {
      const response = await fetch(
        `${API_URL}/api/add_servicein_cart`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
          body: JSON.stringify({ addsubservice_id }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data?.message || "Failed to add service");
      } else {
        alert("Service added to cart");
      }
    } catch (err) {
      console.error(err);
      alert("Server error while adding service to cart");
    }
  };

  return (
    <div>
      <Header />

      <div style={{ display: "flex", gap: "20px", padding: "20px" }}>
        {/* 🔹 Sidebar */}
        <div
          style={{
            width: "250px",
            background: "#e3f2fd",
            padding: "15px",
            borderRadius: "8px",
          }}
        >
          <h3>Categories</h3>
          {categories.map((cat) => (
            <p
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              style={{
                cursor: "pointer",
                padding: "8px",
                fontWeight: selectedCategory === cat ? "bold" : "normal",
                background: selectedCategory === cat ? "#90caf9" : "transparent",
                borderRadius: "5px",
              }}
            >
              {cat}
            </p>
          ))}
        </div>

        {/* 🔹 Services */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "20px",
            flex: 1,
          }}
        >
          {error && <p style={{ color: "red" }}>{error}</p>}

          {filteredServices.length === 0 ? (
            <p>No services found</p>
          ) : (
            filteredServices.map((eachserv) => (
              <div
                key={eachserv.addsubservice_id}
                style={{
                  border: "1px solid #ccc",
                  padding: "15px",
                  width: "280px",
                  borderRadius: "8px",
                }}
              >
                <h4>{eachserv.service_type}</h4>
                <h5>{eachserv.subservice_name}</h5>
                <p>{eachserv.description}</p>

                {eachserv.image && (
                  <img
                    src={eachserv.image}
                    alt={eachserv.subservice_name || "Service Image"}
                    style={{
                      width: "100%",
                      height: "150px",
                      objectFit: "cover",
                    }}
                  />
                )}

                <p>
                  <strong>₹{eachserv.price}</strong>
                </p>

                <button onClick={() => servicetocart(eachserv.addsubservice_id)}>
                  Add to Cart
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Getservices;