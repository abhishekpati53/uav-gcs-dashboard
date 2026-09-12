import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Polyline, Circle, Popup, useMap, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Map as MapIcon, Layers, Target, Compass, Crosshair } from 'lucide-react';

// Custom SVG Drone Icon
const createDroneIcon = (heading) => {
  const svgString = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="44" height="44" style="transform: rotate(${heading}deg); transform-origin: center;">
      <circle cx="50" cy="50" r="45" fill="none" stroke="#00f0ff" stroke-width="1.5" stroke-dasharray="4,4" opacity="0.6"/>
      <path d="M 50 15 L 62 42 L 50 35 L 38 42 Z" fill="#00ff66" stroke="#000" stroke-width="1.5"/>
      <circle cx="20" cy="20" r="10" fill="none" stroke="#00f0ff" stroke-width="2"/>
      <circle cx="80" cy="20" r="10" fill="none" stroke="#00f0ff" stroke-width="2"/>
      <circle cx="20" cy="80" r="10" fill="none" stroke="#00f0ff" stroke-width="2"/>
      <circle cx="80" cy="80" r="10" fill="none" stroke="#00f0ff" stroke-width="2"/>
      <line x1="20" y1="20" x2="80" y2="80" stroke="#00f0ff" stroke-width="3"/>
      <line x1="80" y1="20" x2="20" y2="80" stroke="#00f0ff" stroke-width="3"/>
      <circle cx="50" cy="50" r="8" fill="#00f0ff"/>
    </svg>
  `;
  return L.divIcon({
    html: svgString,
    className: 'custom-drone-icon',
    iconSize: [44, 44],
    iconAnchor: [22, 22],
  });
};

// Custom Waypoint Marker Icon
const createWaypointIcon = (index) => {
  return L.divIcon({
    html: `
      <div style="
        background: #060913; 
        border: 2px solid #ffb700; 
        color: #ffb700; 
        width: 26px; 
        height: 26px; 
        border-radius: 50%; 
        display: flex; 
        align-items: center; 
        justify-content: center; 
        font-family: 'JetBrains Mono', monospace; 
        font-size: 11px; 
        font-weight: bold;
        box-shadow: 0 0 10px rgba(255, 183, 0, 0.6);
      ">
        WP${index}
      </div>
    `,
    className: 'custom-wp-icon',
    iconSize: [26, 26],
    iconAnchor: [13, 13],
  });
};

// Component to dynamically pan map center to drone
function MapRecenter({ position, autoCenter }) {
  const map = useMap();
  useEffect(() => {
    if (autoCenter && position) {
      map.panTo(position, { animate: true, duration: 0.5 });
    }
  }, [position, autoCenter, map]);
  return null;
}

// Click listener to add new mission waypoints
function MapClickListener({ onAddWaypoint }) {
  useMapEvents({
    click(e) {
      onAddWaypoint(e.latlng.lat, e.latlng.lng);
    },
  });
  return null;
}

export default function TacticalMap({ 
  telemetry, 
  waypoints, 
  onAddWaypoint, 
  flightHistory 
}) {
  const [mapTile, setMapTile] = useState('dark');
  const [autoCenter, setAutoCenter] = useState(true);

  const tileUrls = {
    dark: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
    satellite: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
  };

  const dronePos = [telemetry.latitude, telemetry.longitude];

  // Build waypoint path polyline
  const waypointPath = waypoints.map(wp => [wp.lat, wp.lng]);

  return (
    <div className="glass-panel" style={{ height: '100%', padding: '12px', display: 'flex', flexDirection: 'column', position: 'relative' }}>
      {/* Header Bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
        <h3 className="hud-title" style={{ fontSize: '0.95rem' }}>
          <MapIcon size={16} /> TACTICAL GIS FLIGHT MAP
        </h3>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button 
            onClick={() => setAutoCenter(!autoCenter)}
            className={`btn-tactical ${autoCenter ? '' : 'btn-warning'}`}
            style={{ padding: '4px 8px', fontSize: '0.72rem' }}
          >
            <Crosshair size={12} /> {autoCenter ? 'TRACKING ON' : 'TRACKING OFF'}
          </button>
          <button 
            onClick={() => setMapTile(mapTile === 'dark' ? 'satellite' : 'dark')}
            className="btn-tactical"
            style={{ padding: '4px 8px', fontSize: '0.72rem' }}
          >
            <Layers size={12} /> {mapTile === 'dark' ? 'SATELLITE' : 'DARK TACTICAL'}
          </button>
        </div>
      </div>

      {/* Leaflet Container */}
      <div style={{ flex: 1, position: 'relative', borderRadius: '8px', overflow: 'hidden' }}>
        <MapContainer 
          center={dronePos} 
          zoom={15} 
          scrollWheelZoom={true} 
          zoomControl={true}
        >
          <TileLayer
            attribution='&copy; <a href="https://carto.com/">CARTO</a> / ESRI Defense GIS'
            url={tileUrls[mapTile]}
          />
          <MapRecenter position={dronePos} autoCenter={autoCenter} />
          <MapClickListener onAddWaypoint={onAddWaypoint} />

          {/* Active Flight Path Trail */}
          {flightHistory.length > 1 && (
            <Polyline 
              positions={flightHistory} 
              pathOptions={{ color: '#00f0ff', weight: 2.5, opacity: 0.8, dashArray: '5, 5' }} 
            />
          )}

          {/* Planned Mission Route */}
          {waypointPath.length > 1 && (
            <Polyline 
              positions={waypointPath} 
              pathOptions={{ color: '#ffb700', weight: 2, opacity: 0.7 }} 
            />
          )}

          {/* Geofence Safety Perimeter (1000m radius around Home) */}
          <Circle 
            center={[28.6139, 77.2090]} 
            radius={800} 
            pathOptions={{ color: '#ff3366', fillColor: '#ff3366', fillOpacity: 0.05, dashArray: '8, 8' }} 
          />

          {/* Waypoint Markers */}
          {waypoints.map((wp, idx) => (
            <Marker key={wp.id} position={[wp.lat, wp.lng]} icon={createWaypointIcon(idx)}>
              <Popup>
                <div style={{ color: '#000', fontFamily: 'sans-serif' }}>
                  <strong>{wp.label || `Waypoint ${idx}`}</strong><br />
                  Target Altitude: {wp.alt}m<br />
                  Coords: {wp.lat.toFixed(4)}, {wp.lng.toFixed(4)}
                </div>
              </Popup>
            </Marker>
          ))}

          {/* Moving UAV Drone Marker */}
          <Marker position={dronePos} icon={createDroneIcon(telemetry.heading)}>
            <Popup>
              <div style={{ color: '#000', fontFamily: 'sans-serif' }}>
                <strong>UAV #AF-9042</strong><br />
                Alt: {telemetry.altitude}m<br />
                Speed: {telemetry.groundSpeed} m/s<br />
                Mode: {telemetry.mode}
              </div>
            </Popup>
          </Marker>
        </MapContainer>

        {/* Map Coordinates Overlay */}
        <div style={{
          position: 'absolute',
          bottom: '12px',
          left: '12px',
          zIndex: 1000,
          background: 'rgba(6, 9, 19, 0.85)',
          border: '1px solid var(--border-color)',
          padding: '6px 12px',
          borderRadius: '6px',
          fontSize: '0.72rem',
          color: 'var(--accent-cyan)',
          backdropFilter: 'blur(8px)'
        }} className="font-mono">
          LAT: {telemetry.latitude.toFixed(6)}° N | LNG: {telemetry.longitude.toFixed(6)}° E | GEOFENCE: SAFE (800m)
        </div>
      </div>
    </div>
  );
}
