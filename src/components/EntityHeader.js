import React from "react";
import { Link } from "react-router-dom";
import { FaRegStar } from "react-icons/fa";

const EntityHeader = ({ entity }) => {
  const truncateText = (text, limit) => {
    if (!text) return "";
    return text.length > limit ? text.slice(0, limit) + "..." : text;
  };

  const avgRating = entity?.rating || 0;
  const intRating = Math.floor(avgRating);
  const decimalRating = avgRating - intRating;
  const remainingStars = Math.max(0, 5 - intRating - (decimalRating > 0 ? 1 : 0));

  const StarBox = ({ fillPercent }) => (
    <div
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
          width: `${fillPercent}%`,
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
  );

  return (
    <Link
      to={`/${encodeURIComponent(entity.subcategory_name)}/${encodeURIComponent(
        entity.entity_name
      )}`}
      style={{ textDecoration: "none", color: "inherit" }}
    >
      <div
        key={entity.entity_id}
        style={{
          border: "1px solid #ccccccff",
          padding: "15px",
          marginBottom: "10px",
          borderRadius: "8px",
          margin: "15px",
          width: "250px",
          height: "250px",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <h2>{entity.entity_name}</h2>
          {entity.logo_url ? (
            <img
              src={entity.logo_url}
              alt={entity.entity_name}
              style={{ width: "50px", height: "50px", objectFit: "cover", borderRadius: "5px" }}
            />
          ) : (
            <h3 style={{ fontStyle: "italic" }}>{entity.entity_name}</h3>
          )}
        </div>

        <p>{entity.subcategory_name}</p>
        <p>{entity.website}</p>
        <p>{truncateText(entity.location, 30)}</p>

        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          {[...Array(intRating)].map((_, i) => (
            <StarBox key={i} fillPercent={100} />
          ))}
          {decimalRating > 0 && <StarBox fillPercent={decimalRating * 100} />}
          {[...Array(remainingStars)].map((_, i) => (
            <StarBox key={i} fillPercent={0} />
          ))}
        </div>

        <h4>
          rating: {avgRating.toFixed(1)} raters: {entity?.review_count || 0}
        </h4>
      </div>
    </Link>
  );
};

export default EntityHeader;