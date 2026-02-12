import Slider from "../components/Slider";
import pin from "../assets/location_pin.png";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const theme = {
  blue: "#1E3A8A",
};

export default function Location() {
  // Fictitious address and coordinates for the church
  const address = "1885 Chancellor Dr, Winnipeg, MB R3T 4C4, Canada";
  // Target coordinates to display on the map (clickable pin)
  const targetLat = 49.81021754676093;
  const targetLng = -97.16127297204343;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${targetLat},${targetLng}`;

  // Custom Leaflet icon using the provided pin image
  const pinIcon = L.icon({
    iconUrl: pin,
    iconSize: [40, 40],
    iconAnchor: [20, 40], // bottom-center
    popupAnchor: [0, -40],
  });
  return (
    <div>
      <Slider />
      <section style={{ padding: "1rem" }}>
        <h2 style={{ color: theme.blue }}>Our Location</h2>
        <p>
          Address: <strong>{address}</strong>
        </p>
        <div
          style={{
            border: `2px solid ${theme.blue}`,
            borderRadius: 8,
            overflow: "hidden",
          }}
        >
          <MapContainer
            center={[targetLat, targetLng]}
            zoom={15}
            scrollWheelZoom={false}
            style={{ height: 400, width: "100%" }}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <Marker
              position={[targetLat, targetLng]}
              icon={pinIcon}
              eventHandlers={{
                click: () =>
                  window.open(directionsUrl, "_blank", "noopener,noreferrer"),
              }}
            >
              <Popup>
                <div>
                  <div>
                    <strong>The Stone Church Winnipeg</strong>
                  </div>
                  <div>{address}</div>
                  <div style={{ marginTop: 6 }}>
                    <a
                      href={directionsUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                    >
                      Get Directions
                    </a>
                  </div>
                </div>
              </Popup>
            </Marker>
          </MapContainer>
        </div>
      </section>
    </div>
  );
}
