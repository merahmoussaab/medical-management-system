import React, { useState } from "react";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import L from "leaflet";

const markerIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

function LocationMarker({ setCoordinates, setAddress }) {
  useMapEvents({
    click: async (e) => {
      const { lat, lng } = e.latlng;
      setCoordinates({ lat, lng });

      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}`
      );
      const data = await res.json();
      setAddress(data.display_name || "");
    },
  });



  
  return null;
}

export default function MapPicker({ coordinates, setCoordinates, setAddress }) {
  return (
    <div style={{ height: "300px", width: "100%", marginTop: "15px" }}>
      <MapContainer
        center={[36.7538, 3.0588]} // Default: Alger
        zoom={12}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <LocationMarker setCoordinates={setCoordinates} setAddress={setAddress} />

        {coordinates.lat && (
          <Marker
            position={[coordinates.lat, coordinates.lng]}
            icon={markerIcon}
          />
        )}
      </MapContainer>
    </div>
  );
}
