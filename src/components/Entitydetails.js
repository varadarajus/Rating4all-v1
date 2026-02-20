import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Header from "./Header";
import { FaStar, FaRegStar } from "react-icons/fa";
import { jwtDecode } from "jwt-decode"; 
const API_URL = process.env.REACT_APP_API_URL;

const StarRating = ({ value, onChange }) => {
  return (
    <>
      {[1, 2, 3, 4, 5].map((v) => (
        <button
          key={v}
          type="button"
          onClick={() => onChange(v)}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: "2px",
          }}
        >
          {v <= value ? <FaStar color="orange" /> : <FaRegStar color="orange" />}
        </button>
      ))}
    </>
  );
};

const Entitydetails = () => {
  const { subcategoryName, entityName } = useParams();

  const decodedSubcategory = decodeURIComponent(subcategoryName);
  const decodedEntity = decodeURIComponent(entityName);

  const [entity, setEntity] = useState(null);
  const [loading, setLoading] = useState(true);

  // Ratings
  const [quality, setQuality] = useState(0);
  const [valueForMoney, setValueForMoney] = useState(0);
  const [customerHandling, setCustomerHandling] = useState(0);
  const [timeliness, setTimeliness] = useState(0);

  const [reviewText, setReviewText] = useState("");
  const [userDetails, setUserDetails] = useState(null);
  
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) return;

    try {
      const decoded = jwtDecode(token);
      setUserDetails(decoded);
    } catch (err) {
      console.error("Invalid token");
    }
  }, [token]);

  useEffect(() => {
    const fetchEntity = async () => {
      try {
        const res = await fetch(`${API_URL}/api/entities`);
        const data = await res.json();

        const found = data.find(
          (e) =>
            e.subcategory_name.toLowerCase() === decodedSubcategory.toLowerCase() &&
            e.entity_name.toLowerCase() === decodedEntity.toLowerCase()
        );

        setEntity(found || null);
      } catch (err) {
        console.error("Error fetching entity:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchEntity();
  }, [decodedSubcategory, decodedEntity]);

  if (loading) return <p>Loading...</p>;
  if (!entity) return <p>Entity not found</p>;

  const overallRating =
    quality * 0.8 + valueForMoney * 0.05 + customerHandling * 0.1 + timeliness * 0.05;

  const handleSubmit = async () => {
    if (!userDetails) {
      alert("Please login to submit a review");
      return;
    }

    if (!quality || !valueForMoney || !customerHandling || !timeliness) {
      alert("Please rate all categories");
      return;
    }

    if (overallRating < 3 && reviewText.trim() === "") {
      alert("Please provide feedback for ratings");
      return;
    }

    try {
      const res = await fetch(
        `${API_URL}/api/rating/${entity.entity_id}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + token,
          },
          body: JSON.stringify({
            user_id: userDetails.id,
            quality,
            valueForMoney,
            customerHandling,
            timeliness,
            reviewText,
          }),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Failed to submit rating");
        return;
      }

      alert("Rating submitted successfully");

      setQuality(0);
      setValueForMoney(0);
      setCustomerHandling(0);
      setTimeliness(0);
      setReviewText("");
    } catch (err) {
      console.error("Submit error:", err);
      alert("Server error");
    }
  };

  const avgRating = entity.rating || 0;
  const intRating = Math.floor(avgRating);
  const decimalRating = avgRating - intRating;
  const remainingStars = Math.max(0, 5 - intRating - (decimalRating > 0 ? 1 : 0));
  const reviewCount = entity.review_count || 0;

  const handleOrderItems = () => {
    navigate(`/orders_items/${entity.entity_id}`);
  };

  console.log(entity);

  return (
    <div>
      <Header />

      <div
        style={{
          padding: "20px",
          width: "80%",
          margin: "20px auto",
          border: "1px solid #ccc",
          borderRadius: "8px",
        }}
      >
        {/* ---------- Header Section ---------- */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "20px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
            {entity.logo_url ? (
              <img
                src={entity.logo_url}
                alt={entity.entity_name}
                style={{
                  width: "120px",
                  height: "120px",
                  objectFit: "contain",
                  borderRadius: "8px",
                }}
              />
            ) : (
              <div
                style={{
                  width: "120px",
                  height: "120px",
                  background: "#f0f0f0",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: "8px",
                }}
              >
                No Logo
              </div>
            )}

            <h2>{entity.entity_name}</h2>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            {/* Star container */}
            {[...Array(intRating)].map((_, index) => (
              <div
                key={index}
                style={{
                  position: "relative",
                  width: "20px",
                  height: "20px",
                  border: "1px solid #1cb4e2",
                  overflow: "hidden",
                  borderRadius: "3px",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    backgroundColor: "#18c48a",
                  }}
                />
                <div
                  style={{
                    position: "relative",
                    zIndex: 1,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    height: "100%",
                  }}
                >
                  <FaRegStar color="orange" size={14} />
                </div>
              </div>
            ))}

            {decimalRating > 0 && (
              <div
                style={{
                  position: "relative",
                  width: "20px",
                  height: "20px",
                  border: "1px solid #1cb4e2",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: `${decimalRating * 100}%`,
                    height: "100%",
                    backgroundColor: "#18c48a",
                  }}
                />
                <div
                  style={{
                    position: "relative",
                    zIndex: 1,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    height: "100%",
                  }}
                >
                  <FaRegStar color="orange" />
                </div>
              </div>
            )}

            {[...Array(remainingStars)].map((_, index) => (
              <div
                key={index}
                style={{
                  position: "relative",
                  width: "20px",
                  height: "20px",
                  border: "1px solid #18c48a",
                  overflow: "hidden",
                  borderRadius: "3px",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "0%",
                    height: "100%",
                    backgroundColor: "#18c48a",
                  }}
                />
                <div
                  style={{
                    position: "relative",
                    zIndex: 1,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    height: "100%",
                  }}
                >
                  <FaRegStar color="orange" size={14} />
                </div>
              </div>
            ))}
          </div>

          <h3>
            {avgRating.toFixed(1)} of {reviewCount} reviews
          </h3>
          <button
            onClick={handleOrderItems}
            style={{
              padding: "10px 20px",
              backgroundColor: "#4CAF50",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            Order Items
          </button>
        </div>

        {/* ---------- Entity Details ---------- */}
        {entity.description && (
          <div style={{ border: "1px solid black" }}>
            <p>{entity.description}</p>
          </div>
        )}

        <p>
          <strong>Phone:</strong> {entity.phone}
        </p>
        <p>
          <strong>Email:</strong> {entity.email}
        </p>

        {entity.website && (
          <p>
            <strong>Website:</strong>{" "}
            <a href={entity.website} target="_blank" rel="noopener noreferrer">
              Visit
            </a>
          </p>
        )}

        <p>
          <strong>Established:</strong> {entity.established_date}
        </p>
        <p>
          <strong>Timings:</strong> {entity.timings}
        </p>
        <p>
          <strong>Location:</strong> {entity.location}
        </p>

        <hr />

        {/* ---------- Review Section ---------- */}
        <h3>Add Ratings</h3>

        <p>
          Quality <StarRating value={quality} onChange={setQuality} />
        </p>
        <p>
          Value for Money <StarRating value={valueForMoney} onChange={setValueForMoney} />
        </p>
        <p>
          Customer Handling{" "}
          <StarRating value={customerHandling} onChange={setCustomerHandling} />
        </p>
        <p>
          Timeliness <StarRating value={timeliness} onChange={setTimeliness} />
        </p>

        {overallRating < 3 && (
          <textarea
            required
            placeholder="Write your feedback..."
            value={reviewText}
            onChange={(e) => setReviewText(e.target.value)}
            style={{ width: "100%", height: "100px", marginTop: "10px" }}
          />
        )}

        <button
          onClick={handleSubmit}
          style={{
            marginTop: "10px",
            padding: "10px 20px",
            backgroundColor: "#4CAF50",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Submit Review
        </button>
      </div>
    </div>
  );
};

export default Entitydetails;