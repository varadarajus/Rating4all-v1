import React, { useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";
import Header from "./Header";
import { useNavigate } from "react-router-dom";

const API_URL = process.env.REACT_APP_API_URL;

const CartItems = () => {
  const [userDetails, setUserDetails] = useState(null);
  const [products, setProducts] = useState([]);
  const [services, setServices] = useState([]);

  const token = localStorage.getItem("token");
  const navigate=useNavigate();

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

  useEffect(() => {
    if (!userDetails?.id) return;

    const fetchProducts = async () => {
      try {
        const res = await fetch(`${API_URL}/api/cart/${userDetails.id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        setProducts(data || []);
      } catch (err) {
        console.error("Error fetching products:", err);
      }
    };

    fetchProducts();
  }, [userDetails?.id, token]);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await fetch(`${API_URL}/api/get_cart_services`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        setServices(data.data || data || []);
      } catch (err) {
        console.error("Error fetching services:", err);
      }
    };

    fetchServices();
  }, [token]);

  const totalProductPrice = products.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const isCartEmpty = products.length === 0 && services.length === 0;

  const proceedtocheck=()=>{
   (navigate("/getlocation"))
  }

  return (
    <>
      <Header />
      <h2>My Cart</h2>

      {isCartEmpty ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "flex-end",
              marginBottom: "20px",
            }}
          >
            <button onClick={proceedtocheck} style={{ padding: "10px" }}>Proceed to Checkout</button>
          </div>

          {products.length > 0 && (
            <>
              <h3 style={{ color: "blue" }}>
                Product Total: ₹{totalProductPrice.toFixed(2)}
              </h3>
              <h2>Product Cart</h2>
              {products.map((item) => (
                <div
                  key={item.id}
                  style={{
                    border: "1px solid #ccc",
                    margin: "10px",
                    padding: "10px",
                    display: "flex",
                    justifyContent: "space-around",
                    alignItems: "center",
                  }}
                >
                  <img src={item.item_image_url} alt={item.item_name} width="80" />
                  <h3>{item.item_name}</h3>
                  <p>₹{item.price}</p>
                  <p>Qty: {item.quantity}</p>
                  <p>Total: ₹{item.price * item.quantity}</p>
                </div>
              ))}
            </>
          )}

          {services.length > 0 && (
            <>
              <h2>Service Cart</h2>
              {services.map((service) => (
                <div
                  key={service.addsubservice_id}
                  style={{
                    border: "1px solid #ddd",
                    margin: "10px",
                    padding: "10px",
                    display: "flex",
                    justifyContent: "space-around",
                    alignItems: "center",
                  }}
                >
                  <img
                    src={service.image}
                    alt={service.subservice_name}
                    width="100"
                  />
                  <h3>{service.subservice_name}</h3>
                  <p>₹{service.price}</p>
                </div>
              ))}
            </>
          )}
        </>
      )}
    </>
  );
};

export default CartItems;