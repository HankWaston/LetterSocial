import MapView from "../components/MapView.jsx";

export default function MapPage({ selectedLocation, onLocationChange, postLocation, onUseLocation, onClearPostLocation }) {
  return (
    <section className="map-panel router-map-panel">
      <div className="map-panel-heading"><div><span className="eyebrow">MAPBOX COMMUNITY</span><h2>Bản đồ cộng đồng Letters Social Mini</h2></div></div>
      <MapView onLocationChange={onLocationChange}/>
      {selectedLocation ? (
        <div className="map-selection">
          <p>Đã chọn: {selectedLocation.lat.toFixed(5)}, {selectedLocation.lng.toFixed(5)}</p>
          <button type="button" onClick={onUseLocation}>Sử dụng vị trí này cho bài đăng</button>
        </div>
      ) : <p className="map-hint">Nhấn vào bản đồ hoặc tìm kiếm địa điểm để chọn vị trí.</p>}
      {postLocation && <p className="route-location-status" role="status">Vị trí đã được lưu để đính kèm bài đăng: {postLocation.lat.toFixed(5)}, {postLocation.lng.toFixed(5)}. <button type="button" className="text-button" onClick={onClearPostLocation}>Bỏ vị trí</button></p>}
    </section>
  );
}
