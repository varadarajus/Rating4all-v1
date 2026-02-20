import React, { useState, useEffect } from 'react';
import Header from './Header';
import { Link } from 'react-router-dom';

const API_URL = process.env.REACT_APP_API_URL;

const Adminaddcategory = () => {
  const [categoryName, setCategoryName] = useState('');
  const [categories, setCategories] = useState([]);

  const handleAddCategory = async () => {
    try {
      const response = await fetch(`${API_URL}/api/add-category`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ category_name: categoryName }),
      });

      if (response.ok) {
        alert('Category added successfully');
        setCategoryName('');
        fetchCategories();
      } else {
        alert('Failed to add category');
      }
    } catch (error) {
      console.error('Error adding category:', error);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await fetch(`${API_URL}/api/categories`);
      const data = await response.json();
      setCategories(data);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  return (
    <div>
      <Header />
      <h2>Admin Add Category Page</h2>

      <input
        type="text"
        placeholder="Category Name"
        value={categoryName}
        onChange={(e) => setCategoryName(e.target.value)}
      />

      <button style={{ margin: '10px' }} onClick={handleAddCategory}>
        Add Category
      </button>

      <div style={{ display: "flex", flexWrap: "wrap", marginTop: "20px" }}>
        {categories.map((category) => (
          <Link
            key={category.id}
            to={`/admin/add-subcategory/${category.category_name}`}
            style={{ textDecoration: "none" }}
          >
            <div
              style={{
                margin: '10px',
                border: "1px solid black",
                borderRadius: "5px",
                width: "150px",
                height: "50px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "black"
              }}
            >
              {category.category_name}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Adminaddcategory;