import React, { useState, useEffect } from "react";
import Header from "./Header";
import { Link } from "react-router-dom";

const API_URL = process.env.REACT_APP_API_URL;

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [subCategories, setSubCategories] = useState([]);
  const [showOverlay, setShowOverlay] = useState(false);

  const fetchCategories = async () => {
    try {
      const response = await fetch(`${API_URL}/api/categories`);
      const data = await response.json();
      setCategories(data);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  const fetchSubCategories = async (categoryName) => {
    try {
      const response = await fetch(
        `${API_URL}/api/subcategories/${categoryName}`
      );
      const data = await response.json();
      setSubCategories(data);
      setShowOverlay(true);
    } catch (error) {
      console.error("Error fetching subcategories:", error);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  return (
    <div>
      <Header />
      <h2 style={{ textAlign: "center" }}>Categories Page</h2>

      <div style={{ display: "flex", flexWrap: "wrap", padding: "20px" }}>
        {categories.map((category) => (
          <div
            key={category.id}
            onClick={() => fetchSubCategories(category.category_name)}
            style={{
              border: "1px solid #ccc",
              borderRadius: "8px",
              padding: "20px",
              margin: "10px",
              width: "200px",
              textAlign: "center",
              cursor: "pointer",
              boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
              transition: "transform 0.2s",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "scale(1.05)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.transform = "scale(1)")
            }
          >
            <h3>{category.category_name}</h3>
          </div>
        ))}
      </div>

      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          height: "100vh",
          width: "100vw",
          background: "rgba(0,0,0,0.5)",
          opacity: showOverlay ? 1 : 0,
          pointerEvents: showOverlay ? "auto" : "none",
          transition: "opacity 0.4s ease",
        }}
        onClick={() => setShowOverlay(false)}
      >
        <div
          onClick={(e) => e.stopPropagation()}
          style={{
            position: "absolute",
            bottom: 0,
            width: "100%",
            background: "#fff",
            padding: "20px",
            borderRadius: "20px 20px 0 0",
            transform: showOverlay ? "translateY(0)" : "translateY(100%)",
            transition: "transform 0.4s ease",
            maxHeight: "70vh",
            overflowY: "auto",
          }}
        >
          <h3>Sub Categories</h3>

          <ul style={{ listStyle: "none", padding: 0 }}>
            {subCategories.map((sub) => (
              <li key={sub.id} style={{ padding: "10px 0" }}>
                <Link to={`/${sub.subcategory_name}`}>{sub.subcategory_name}</Link>
              </li>
            ))}
          </ul>

          <button
            onClick={() => setShowOverlay(false)}
            style={{
              marginTop: "10px",
              padding: "8px 16px",
              border: "none",
              borderRadius: "4px",
              background: "#007bff",
              color: "#fff",
              cursor: "pointer",
            }}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default Categories;