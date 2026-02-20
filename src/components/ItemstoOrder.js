import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Header from "./Header";
import { jwtDecode } from "jwt-decode";

const API_URL = process.env.REACT_APP_API_URL;

const ItemstoOrder = () => {
  const { entity_id } = useParams();

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cartItems, setCartItems] = useState({});
  const [userDetails, setUserDetails] = useState(null);

  const token = localStorage.getItem("token");

  // 🔹 Decode token if available
  useEffect(() => {
    if (!token) return;

    try {
      const decoded = jwtDecode(token);
      setUserDetails(decoded);
    } catch (err) {
      console.error("Invalid token");
      localStorage.removeItem("token");
    }
  }, [token]);

  // 🔹 Fetch items for the entity
  useEffect(() => {
    const fetchItems = async () => {
      try {
        const response = await fetch(`${API_URL}/api/items/${entity_id}`);
        const data = await response.json();
        setItems(data);
      } catch (error) {
        console.error("Error fetching items:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchItems();
  }, [entity_id]);

  /* ---------------- Cart actions ---------------- */
  const addCartBtn = (item_id) =>
    setCartItems((prev) => ({ ...prev, [item_id]: 1 }));

  const increment = (item_id) =>
    setCartItems((prev) => ({ ...prev, [item_id]: prev[item_id] + 1 }));

  const decrement = (item_id) =>
    setCartItems((prev) => {
      const newQty = prev[item_id] - 1;
      if (newQty <= 0) {
        const { [item_id]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [item_id]: newQty };
    });

  // 🔹 Save cart to server
  const saveCart = async () => {
    if (!userDetails) return alert("Login required");

    const cartItemDetails = items
      .filter((item) => cartItems[item.item_id])
      .map((item) => ({
        entity_id: entity_id,
        item_id: item.item_id,
        item_name: item.item_name,
        item_image_url: item.image_url,
        price: item.price,
        unit: item.unit,
        quantity: cartItems[item.item_id],
      }));

    if (!cartItemDetails.length)
      return alert("No items in cart to save!");

    try {
      const response = await fetch(
        `${API_URL}/api/add-to-cart/${userDetails.id}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(cartItemDetails),
        }
      );

      const data = await response.json();
      console.log(data);
      alert("Cart saved successfully");
    } catch (error) {
      console.error("Save cart error:", error);
    }
  };

  return (
    <div>
      <Header />

      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <h2>Items to Order</h2>
        {Object.keys(cartItems).length > 0 && (
          <button style={{ marginTop: "20px" }} onClick={saveCart}>
            Save Cart
          </button>
        )}
      </div>

      {loading && <p>Loading items...</p>}
      {!loading && items.length === 0 && <p>No items available.</p>}

      {!loading && items.length > 0 && (
        <div
          style={{
            marginTop: "10px",
            display: "flex",
            gap: "10px",
            flexWrap: "wrap",
          }}
        >
          {items.map((item) => (
            <div
              key={item.item_id}
              style={{
                border: "1px solid #eee",
                padding: "10px",
                width: "150px",
                height: "230px",
                backgroundColor: "#f9f9f9",
              }}
            >
              <img
                src={item.image_url}
                alt={item.item_name}
                style={{
                  width: "120px",
                  height: "120px",
                  objectFit: "cover",
                }}
              />

              <h4>{item.item_name}</h4>
              <p>
                Price: {item.price} {item.unit}
              </p>

              <div>
                {cartItems[item.item_id] ? (
                  <div>
                    <button onClick={() => decrement(item.item_id)}>
                      -
                    </button>
                    {cartItems[item.item_id]}
                    <button onClick={() => increment(item.item_id)}>
                      +
                    </button>
                  </div>
                ) : (
                  <button onClick={() => addCartBtn(item.item_id)}>
                    Add to Cart
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ItemstoOrder;