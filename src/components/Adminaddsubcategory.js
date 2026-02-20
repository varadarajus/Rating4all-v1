import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import Header from "./Header";

const API_URL = process.env.REACT_APP_API_URL;

const Adminaddsubcategory = () => {
  const { categoryName } = useParams();
  const decodedCategoryName = decodeURIComponent(categoryName);

  const [subcategoryName, setSubcategoryName] = useState("");
  const [subcategories, setSubcategories] = useState([]);

  const handleAddSubcategory = async () => {
    if (!subcategoryName.trim()) {
      alert("Please enter subcategory name");
      return;
    }

    try {
      const response = await fetch(
        `${API_URL}/api/add-subcategory/${decodedCategoryName}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ subcategory_name: subcategoryName }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        alert("Subcategory added successfully");
        setSubcategoryName("");
        fetchSubcategories();
      } else {
        alert(data.message || "Failed to add subcategory");
      }
    } catch (error) {
      console.error("Add subcategory error:", error);
    }
  };

  const fetchSubcategories = async () => {
    try {
      const response = await fetch(
        `${API_URL}/api/subcategories/${decodedCategoryName}`
      );

      if (response.ok) {
        const data = await response.json();
        setSubcategories(data);
      }
    } catch (error) {
      console.error("Fetch subcategories error:", error);
    }
  };

  useEffect(() => {
    const loadSubcategories = async () => {
      try {
        const response = await fetch(
          `${API_URL}/api/subcategories/${decodedCategoryName}`
        );

        if (response.ok) {
          const data = await response.json();
          setSubcategories(data);
        }
      } catch (error) {
        console.error("Initial load error:", error);
      }
    };

    loadSubcategories();
  }, [decodedCategoryName]);

  return (
    <div>
      <Header />

      <h2>Add Subcategory</h2>
      <p>
        <strong>Category:</strong> {decodedCategoryName}
      </p>

      <input
        type="text"
        placeholder="Subcategory Name"
        value={subcategoryName}
        onChange={(e) => setSubcategoryName(e.target.value)}
      />

      <button onClick={handleAddSubcategory}>Add</button>

      <h3>Existing Subcategories</h3>
      <ul>
        {subcategories.map((sub) => (
          <li key={sub.id}>{sub.subcategory_name}</li>
        ))}
      </ul>
    </div>
  );
};

export default Adminaddsubcategory;