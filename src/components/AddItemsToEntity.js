import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

const API_URL = process.env.REACT_APP_API_URL;

const AddItemsToEntity = () => {
  const { entity_id, item_id } = useParams();
  const navigate = useNavigate();

  const [item_name, setItemName] = useState("");
  const [price, setPrice] = useState("");
  const [unit, setUnit] = useState("");
  const [image_url, setImageUrl] = useState("");
  const [description, setDescription] = useState("");

  const isEditMode = Boolean(item_id);

  useEffect(() => {
    if (!isEditMode) return;

    const fetchItem = async () => {
      try {
        const res = await fetch(`${API_URL}/api/item/${item_id}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });

        const data = await res.json();

        setItemName(data.item_name);
        setPrice(data.price);
        setUnit(data.unit);
        setImageUrl(data.image_url);
        setDescription(data.description);
      } catch (err) {
        console.error("Failed to load item", err);
      }
    };

    fetchItem();
  }, [item_id, isEditMode]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const url = isEditMode
      ? `${API_URL}/api/update-item/${item_id}`
      : `${API_URL}/api/add-items-to-entity/${entity_id}`;

    const method = isEditMode ? "PUT" : "POST";

    try {
      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({
          item_name,
          price,
          unit,
          image_url,
          description,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        alert(isEditMode ? "Item updated successfully" : "Item added successfully");
        navigate("/profile");
      } else {
        alert(data.message || "Operation failed");
      }
    } catch (error) {
      console.error("Submit error:", error);
    }
  };

  return (
    <div>
      <h2 style={{ textAlign: "center" }}>
        {isEditMode ? "Update Item" : "Add Items to Entity"}
      </h2>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          width: "400px",
          margin: "auto",
          padding: "20px",
        }}
      >
        <input
          placeholder="Item Name"
          value={item_name}
          onChange={(e) => setItemName(e.target.value)}
          required
          style={{ width: "400px", height: "30px", marginBottom: "10px" }}
        />

        <div
          style={{
            display: "flex",
            gap: "10px",
            width: "400px",
            height: "30px",
            marginBottom: "10px",
          }}
        >
          <input
            placeholder="Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
          />
          <input
            placeholder="Unit (kg, piece, hr)"
            value={unit}
            onChange={(e) => setUnit(e.target.value)}
            required
          />
        </div>

        <input
          placeholder="Image URL"
          value={image_url}
          onChange={(e) => setImageUrl(e.target.value)}
          style={{ width: "400px", height: "30px", marginBottom: "10px" }}
        />

        <textarea
          placeholder="Description"
          rows={6}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={{ marginBottom: "10px" }}
        />

        <button
          type="submit"
          style={{
            width: "400px",
            height: "30px",
            marginBottom: "10px",
          }}
        >
          {isEditMode ? "Update Item" : "Add Item"}
        </button>
      </form>
    </div>
  );
};

export default AddItemsToEntity;