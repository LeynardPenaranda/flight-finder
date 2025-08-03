"use client";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
  useMapEvents,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useTheme } from "next-themes";
import { useEffect, useRef, useState } from "react";
import { getAllFlights } from "@/lib/server/getFlights";
import { Flight } from "@/types";
import { formatMoney } from "@/lib/utils";
import L from "leaflet";
import { Loader2, LocateFixed, Plane } from "lucide-react";
import { renderToStaticMarkup } from "react-dom/server";
import { useRouter, useSearchParams } from "next/navigation";

// Create a custom airplane icon
const planeIcon = L.divIcon({
  html: renderToStaticMarkup(<Plane size={24} color="#1e90ff" />),
  className: "",
  iconSize: [24, 24],
  iconAnchor: [12, 24],
  popupAnchor: [0, -24],
});

// Create a custom user location icon
const userIcon = L.divIcon({
  html: renderToStaticMarkup(<LocateFixed size={24} color="#44ff8b" />),
  className: "",
  iconSize: [28, 28],
  iconAnchor: [14, 28],
  popupAnchor: [0, -28],
});

// Function to draw a curved line between two points
function getArcCoordinates(
  from: [number, number],
  to: [number, number],
  segments = 30
): [number, number][] {
  const [lat1, lng1] = from;
  const [lat2, lng2] = to;
  const arc: [number, number][] = [];
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const lat = lat1 + (lat2 - lat1) * t;
    const lng = lng1 + (lng2 - lng1) * t + Math.sin(Math.PI * t) * 1;
    arc.push([lat, lng]);
  }
  return arc;
}

// When user clicks the map, this clears selection and URL
const MapClickHandler = ({ onClear }: { onClear: () => void }) => {
  const router = useRouter();
  useMapEvents({
    click: () => {
      onClear();
      router.push("/explore");
    },
  });
  return null;
};

const Map = () => {
  const router = useRouter();
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";
  const searchParams = useSearchParams();

  const [flights, setFlights] = useState<Flight[]>([]);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [userLocation, setUserLocation] = useState<[number, number] | null>(
    null
  );
  const markerRefs = useRef<(L.Marker | null)[]>([]);

  // Get user's current location
  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => setUserLocation([pos.coords.latitude, pos.coords.longitude]),
      () => setUserLocation([20, 0]) // fallback if location access denied
    );
  }, []);

  // Fetch all flight data from server
  useEffect(() => {
    const fetchFlights = async () => {
      const res = await getAllFlights();
      if (res) setFlights(res);
    };
    fetchFlights();
  }, []);

  // Check the URL for a destination and auto-select the corresponding marker
  useEffect(() => {
    const dest = searchParams.get("destination");
    if (!dest || flights.length === 0) return;

    const matchIndex = flights.findIndex(
      (f) => f.presentation?.title.toLowerCase() === dest.toLowerCase()
    );

    if (matchIndex !== -1) {
      setSelectedIndex(matchIndex);
      setTimeout(() => {
        markerRefs.current[matchIndex]?.openPopup();
      }, 300);
    }
  }, [searchParams, flights]);

  // Tile layer based on dark/light theme
  const tileUrl = isDark
    ? "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
    : "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png";

  const attribution =
    '&copy; <a href="https://carto.com/">CARTO</a> | &copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors';

  // If location not ready, show loading message
  if (!userLocation) {
    return (
      <div className="p-4 text-center flex items-center gap-4">
        <Loader2 className="animate-spin" />
        Getting your location...
      </div>
    );
  }

  return (
    <div className="w-full h-full max-w-full px-2 bg-background">
      <MapContainer
        center={userLocation}
        zoom={3}
        scrollWheelZoom={true}
        maxBounds={[
          [-90, -180],
          [90, 180],
        ]}
        maxBoundsViscosity={1.0}
        minZoom={2}
        style={{ width: "100%", height: "100%" }}
        className="rounded-lg shadow-md [&_.leaflet-control-attribution]:hidden z-10"
      >
        {/* Reset selection when clicking outside a marker */}
        <MapClickHandler onClear={() => setSelectedIndex(null)} />

        {/* Map tile */}
        <TileLayer url={tileUrl} attribution={attribution} noWrap={true} />

        {/* User marker */}
        <Marker position={userLocation} icon={userIcon}>
          <Popup>Your Location</Popup>
        </Marker>

        {/* Flight markers */}
        {flights.map((flight, index) => {
          const toPos: [number, number] = [flight.lat, flight.lng];

          return (
            <div key={index}>
              <Marker
                position={toPos}
                icon={planeIcon}
                ref={(ref) => {
                  markerRefs.current[index] = ref;
                }}
                eventHandlers={{
                  mouseover: () => {
                    setHoveredIndex(index);
                    markerRefs.current[index]?.openPopup();
                  },
                  mouseout: () => {
                    setHoveredIndex(null);
                    markerRefs.current[index]?.closePopup();
                  },
                  click: () => {
                    setSelectedIndex(index);
                    const title = flight.presentation?.title || "unknown";
                    router.push(
                      `/explore?destination=${encodeURIComponent(title)}`
                    );
                  },
                }}
              >
                <Popup>
                  {flight.presentation?.suggestionTitle || "Unknown"} <br />
                  {formatMoney(flight.price)}
                </Popup>
              </Marker>

              {/* Show dashed line on hover (unless selected) */}
              {hoveredIndex === index && selectedIndex !== index && (
                <Polyline
                  positions={[userLocation, toPos]}
                  pathOptions={{
                    color: "skyblue",
                    weight: 2,
                    opacity: 0.6,
                    dashArray: "4",
                  }}
                />
              )}

              {/* Show solid arc line on selection */}
              {selectedIndex === index && (
                <Polyline
                  positions={getArcCoordinates(userLocation, toPos)}
                  pathOptions={{
                    color: "#1e90ff",
                    weight: 3,
                    opacity: 0.9,
                  }}
                />
              )}
            </div>
          );
        })}
      </MapContainer>
    </div>
  );
};

export default Map;
