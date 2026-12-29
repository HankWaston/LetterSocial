import { useEffect, useRef } from "react";
import mapboxgl from "mapbox-gl";
import MapboxGeocoder from "@mapbox/mapbox-gl-geocoder";
import "mapbox-gl/dist/mapbox-gl.css";
import "@mapbox/mapbox-gl-geocoder/dist/mapbox-gl-geocoder.css";

const HCM = [106.7009, 10.7769];

function MapView({ onLocationChange }) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const markerRef = useRef(null);
  const callbackRef = useRef(onLocationChange);
  const token = import.meta.env.VITE_MAPBOX_TOKEN;

  useEffect(() => {
    callbackRef.current = onLocationChange;
  }, [onLocationChange]);

  useEffect(() => {
    if (!token || !containerRef.current) return undefined;

    const map = new mapboxgl.Map({
      accessToken: token,
      container: containerRef.current,
      style: "mapbox://styles/mapbox/streets-v12",
      center: HCM,
      zoom: 11
    });
    mapRef.current = map;
    map.addControl(new mapboxgl.NavigationControl());

    const marker = new mapboxgl.Marker({ color: "#e63946" })
      .setLngLat(HCM)
      .addTo(map);
    markerRef.current = marker;

    const selectPoint = event => {
      const { lng, lat } = event.lngLat;
      marker.setLngLat([lng, lat]);
      callbackRef.current?.({ lng, lat });
    };
    map.on("click", selectPoint);

    const geocoder = new MapboxGeocoder({
      accessToken: token,
      mapboxgl,
      marker: false,
      placeholder: "Tìm địa điểm..."
    });
    map.addControl(geocoder, "top-left");
    const handleSearchResult = event => {
      const [lng, lat] = event.result.center;
      marker.setLngLat([lng, lat]);
      callbackRef.current?.({ lng, lat });
    };
    geocoder.on("result", handleSearchResult);

    return () => {
      map.off("click", selectPoint);
      geocoder.off("result", handleSearchResult);
      marker.remove();
      map.remove();
      mapRef.current = null;
      markerRef.current = null;
    };
  }, [token]);

  if (!token) {
    return <p className="map-token-error" role="alert">Chưa cấu hình VITE_MAPBOX_TOKEN. Hãy thêm Public Access Token vào file .env.local rồi khởi động lại ứng dụng.</p>;
  }

  return <div ref={containerRef} className="map-container" aria-label="Bản đồ chọn vị trí" />;
}

export default MapView;
