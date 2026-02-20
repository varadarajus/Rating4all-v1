import React, { useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode"; 
import { Link } from "react-router-dom";

function Header() {
  const [userDetails, setUserDetails] = useState(null);
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) return;

    try {
      const decoded = jwtDecode(token);
      setUserDetails(decoded);
    } catch (err) {
      console.error("Invalid token");
      localStorage.removeItem("token");
      setUserDetails(null);
    }
  }, [token]);

  const role = userDetails?.role;

  return (
    <div
      style={{
        padding: "15px",
        borderBottom: "2px solid #ccc",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        backgroundColor: "#f9f9f9",
      }}
    >
      <strong>Rating4All</strong>

      <div style={{ display: "flex", gap: "15px", alignItems: "center" }}>
        <Link to="/getservices" style={{ textDecoration: "none" }}>
          Get Service
        </Link>

        {role === "admin" && (
          <Link to="/adminrating4all" style={{ textDecoration: "none" }}>
            Admin
          </Link>
        )}

        <Link to="/categories" style={{ textDecoration: "none" }}>
          Categories
        </Link>

        {token ? (
          <Link to="/profile" style={{ textDecoration: "none" }}>
            You
          </Link>
        ) : (
          <Link to="/login" style={{ textDecoration: "none" }}>
            Login
          </Link>
        )}

        {userDetails && (
          <Link
            to={`/cart/${userDetails.id}`}
            style={{ textDecoration: "none" }}
          >
            Cart
          </Link>
        )}

        <Link to="/mapview" style={{ textDecoration: "none" }}>
          Map View
        </Link>
      </div>
    </div>
  );
}

export default Header;