import React, { useState } from "react";
import Header from "./Header";  

const GetLocation = () => {
  const [address, setAddress] = useState("");
  const [coords, setCoords] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const getAddressFromCoords = async (lat, lng) => {
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`,
        {
          headers: { "User-Agent": "rating4all-app" }
        }
      );
      const data = await response.json();
      return data?.display_name || "Address not found";
    } catch (err) {
      console.error(err);
      return "Error fetching address";
    }
  };

  const getLiveLocation = () => {
    if (!navigator.geolocation) {
      setError("Geolocation not supported by this browser");
      return;
    }

    setLoading(true);
    setError("");
    setAddress("");
    setCoords(null);

    const watchId = navigator.geolocation.watchPosition(
      async (position) => {
        const { latitude, longitude, accuracy } = position.coords;

        console.log("Lat:", latitude, "Lng:", longitude, "Accuracy:", accuracy);

        if (accuracy > 150) {
          setError("Improving GPS accuracy... please wait");
          return;
        }

        navigator.geolocation.clearWatch(watchId);

        const lat = latitude.toFixed(6);
        const lon = longitude.toFixed(6);

        setCoords({ lat, lon });

        const addr = await getAddressFromCoords(lat, lon);
        setAddress(addr);
        setLoading(false);
        
      },
      () => {
        setError("Location permission denied");
        setLoading(false);
      },
      { enableHighAccuracy: true, timeout: 20000, maximumAge: 0 }
    );
  };

  return (
    <>
    <Header />
    <div style={{ padding: "20px", maxWidth: "400px" }}>
      
      <h2>Get Your Location</h2>
      <button onClick={getLiveLocation}>Use Live Location</button>
      or
      
      <input type="text" placeholder="Enter Address" style={{ width: "100%" }} />

      {loading && <p>Fetching accurate location…</p>}

      {coords && (
        <p>
          <b>Coordinates:</b> {coords.lat}, {coords.lon}
        </p>
      )}

      {address && (
        <p>
          <b>Address:</b> {address}
        </p>
      )}

      {error && <p style={{ color: "red" }}>{error}</p>}
      <button style={{ marginTop: "20px", padding: "10px" }}>confirm Address and Continue</button>
    </div>
    </>
  );
};

export default GetLocation;