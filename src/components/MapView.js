import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
  useMapEvents,
  useMap
} from "react-leaflet";
import L from "leaflet";
import { useEffect, useState, useRef } from "react";
import Header from "./Header";

const API_URL = process.env.REACT_APP_API_URL;

const markerIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41]
});

function MoveMap({ position, follow }) {
  const map = useMap();

  useEffect(() => {
    if (position && follow) {
      map.flyTo(position, map.getZoom(), {
        animate: true,
        duration: 1
      });
    }
  }, [position, follow, map]);

  return null;
}

function LocationPicker({ setPinPos, setFollow }) {
  useMapEvents({
    click(e) {
      setPinPos([e.latlng.lat, e.latlng.lng]);
      setFollow(false);
    }
  });
  return null;
}

export default function MapView() {
  const [userPos, setUserPos] = useState(null);
  const [pinPos, setPinPos] = useState(null);
  const [route, setRoute] = useState([]);

  const [address, setAddress] = useState("");
  const [suggestions, setSuggestions] = useState([]);

  const [followUser, setFollowUser] = useState(true);
  const watchIdRef = useRef(null);

  useEffect(() => {
    if (!navigator.geolocation) {
      alert("Geolocation not supported");
      return;
    }

    watchIdRef.current = navigator.geolocation.watchPosition(
      (pos) => {
        const coords = [pos.coords.latitude, pos.coords.longitude];
        setUserPos(coords);

        if (followUser) {
          setPinPos(coords);
        }
      },
      (err) => {
        console.error(err);
        alert("Location permission denied");
      },
      {
        enableHighAccuracy: true,
        maximumAge: 1000,
        timeout: 5000
      }
    );

    return () => {
      if (watchIdRef.current) {
        navigator.geolocation.clearWatch(watchIdRef.current);
      }
    };
  }, [followUser]);

  async function handleAddressChange(value) {
    setAddress(value);

    if (value.length < 3) {
      setSuggestions([]);
      return;
    }

    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${value}`
    );
    const data = await res.json();
    setSuggestions(data);
  }

  function selectAddress(item) {
    const lat = parseFloat(item.lat);
    const lon = parseFloat(item.lon);

    setPinPos([lat, lon]);
    setAddress(item.display_name);
    setSuggestions([]);
    setFollowUser(false);
  }

  async function getRoute() {
    if (!userPos || !pinPos) return;

    const res = await fetch(
      `${API_URL}/route?from=${userPos.join(",")}&to=${pinPos.join(",")}`
    );
    const data = await res.json();
    setRoute(data.route);
  }

  console.log(userPos);

  if (!userPos) return <p>Getting location...</p>;

  return (
    <>
      <Header />

      <div style={{ margin: "10px" }}>
        <input
          type="text"
          placeholder="Enter address"
          value={address}
          onChange={(e) => handleAddressChange(e.target.value)}
          style={{ width: "400px", padding: "8px" }}
        />

        {suggestions.length > 0 && (
          <ul
            style={{
              listStyle: "none",
              padding: "5px",
              border: "1px solid #ccc",
              width: "400px",
              background: "#fff",
              position: "absolute",
              zIndex: 1000
            }}
          >
            {suggestions.map((item) => (
              <li
                key={item.place_id}
                style={{ cursor: "pointer", padding: "5px" }}
                onClick={() => selectAddress(item)}
              >
                {item.display_name}
              </li>
            ))}
          </ul>
        )}
      </div>

      <button
        onClick={() => setFollowUser(true)}
        style={{ margin: "10px" }}
      >
        Follow Me
      </button>

      <MapContainer center={userPos} zoom={15} style={{ height: "500px" }}>
        <TileLayer
          attribution="© OpenStreetMap"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <MoveMap position={userPos} follow={followUser} />
        <LocationPicker setPinPos={setPinPos} setFollow={setFollowUser} />

        <Marker position={userPos} icon={markerIcon}>
          <Popup>Your Live Location</Popup>
        </Marker>

        {pinPos && (
          <Marker position={pinPos} icon={markerIcon}>
            <Popup>Selected Place</Popup>
          </Marker>
        )}

        {route.length > 0 && <Polyline positions={route} />}
      </MapContainer>

      <button onClick={getRoute} style={{ margin: "10px" }}>
        Get Route
      </button>
    </>
  );
}