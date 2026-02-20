import React, { useState, useEffect } from "react";
import Header from "./Header";
import { useParams } from "react-router-dom";
import EntityHeader from "./EntityHeader";
const API_URL = process.env.REACT_APP_API_URL;
const Displayentities = () => {
  const { subcategoryName } = useParams();
  const decodedSubcategory = decodeURIComponent(subcategoryName);
  const [entities, setEntities] = useState([]);

  useEffect(() => {
    const fetchEntities = async () => {
      try {
        const response = await fetch(
          `${API_URL}/api/entities/${decodedSubcategory}`
        );
        const data = await response.json();
        setEntities(data);
      } catch (error) {
        console.error("Error fetching entities:", error);
      }
    };

    fetchEntities();
  }, [decodedSubcategory]);

  return (
    <div>
      <Header />

      <h2 style={{ textAlign: "center", marginTop: "20px" }}>
        Display Entities Page
      </h2>

      <div style={{ marginTop: "40px" }}>
        {entities.length === 0 ? (
          <p style={{ textAlign: "center" }}>No entities found.</p>
        ) : (
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              padding: "10px",
              margin: "10px",
            }}
          >
            {entities
              .sort((a, b) => b.rating - a.rating)
              .map((entity) => (
                <EntityHeader key={entity.id} entity={entity} />
              ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Displayentities;