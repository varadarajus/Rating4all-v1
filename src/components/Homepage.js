import React, { useEffect, useState } from "react";
import EntityHeader from "./EntityHeader";
import Header from "./Header";

const API_URL = process.env.REACT_APP_API_URL;

const Homepage = () => {
  const [entities, setEntities] = useState([]);
  const [filteredEntities, setFilteredEntities] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const fetchEntities = async () => {
      try {
        const response = await fetch(`${API_URL}/api/entities`);
        const data = await response.json();
        setEntities(data);
        setFilteredEntities(data);
      } catch (err) {
        console.error("Error fetching entities:", err);
      }
    };
    fetchEntities();
  }, []);

  const searchEntities = (query) => {
    setSearchQuery(query);

    const words = query
      .trim()
      .toLowerCase()
      .split(" ")
      .filter((w) => w);

    const filtered = entities.filter((entity) =>
      words.some((word) =>
        entity.entity_name?.toLowerCase().includes(word) ||
        entity.subcategory_name?.toLowerCase().includes(word) ||
        entity.location?.toLowerCase().includes(word) ||
        entity.category_name?.toLowerCase().includes(word) ||
        entity.services?.toLowerCase().includes(word)
      )
    );

    setFilteredEntities(filtered);
  };

  return (
    <>
      <Header />

      <div>
        <h1>Welcome to Rating4All</h1>
        <p>Your one-stop platform for reviews and ratings</p>
      </div>

      <div style={{ marginTop: "20px", marginBottom: "20px" }}>
        <input
          value={searchQuery}
          onChange={(e) => searchEntities(e.target.value)}
          placeholder="Search for entities..."
          style={{ width: "300px", height: "42px", fontSize: "16px", padding: "5px" }}
        />
      </div>

      <div style={{ marginTop: "40px" }}>
        {filteredEntities.length === 0 ? (
          <p>No entities found.</p>
        ) : (
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              padding: "10px",
              margin: "10px",
              gap: "15px",
            }}
          >
            {(filteredEntities.sort((a, b) => (b.rating || 0) - (a.rating || 0))).map(
              (entity) => (
                <EntityHeader key={entity.entity_id} entity={entity} />
              )
            )}
          </div>
        )}
      </div>
    </>
  );
};

export default Homepage;