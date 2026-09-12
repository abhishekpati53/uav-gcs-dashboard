import React from 'react';
import { Navigation, Plus, Trash2, Download, Upload, Play, Shield } from 'lucide-react';

export default function MissionPlanner({ waypoints, setWaypoints, activeWaypointIdx }) {
  const removeWaypoint = (id) => {
    if (waypoints.length <= 1) return;
    setWaypoints(waypoints.filter(wp => wp.id !== id));
  };

  const updateAltitude = (id, newAlt) => {
    setWaypoints(waypoints.map(wp => wp.id === id ? { ...wp, alt: Number(newAlt) } : wp));
  };

  const exportMissionJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(waypoints, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", "mavlink_mission_plan.json");
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const loadPresetMission = (type) => {
    if (type === 'SURVEY') {
      setWaypoints([
        { id: 1, lat: 28.6139, lng: 77.2090, alt: 100, label: 'TAKEOFF / HOME' },
        { id: 2, lat: 28.6250, lng: 77.2180, alt: 120, label: 'GRID ALPHA' },
        { id: 3, lat: 28.6280, lng: 77.2100, alt: 140, label: 'GRID BRAVO' },
        { id: 4, lat: 28.6210, lng: 77.2020, alt: 130, label: 'GRID CHARLIE' },
        { id: 5, lat: 28.6150, lng: 77.2050, alt: 100, label: 'APPROACH HOME' }
      ]);
    } else if (type === 'PERIMETER') {
      setWaypoints([
        { id: 1, lat: 28.6139, lng: 77.2090, alt: 100, label: 'TAKEOFF / HOME' },
        { id: 2, lat: 28.6200, lng: 77.2200, alt: 160, label: 'EAST PERIMETER' },
        { id: 3, lat: 28.6100, lng: 77.2200, alt: 160, label: 'SOUTH PERIMETER' },
        { id: 4, lat: 28.6050, lng: 77.2050, alt: 160, label: 'WEST PERIMETER' }
      ]);
    }
  };

  return (
    <div className="glass-panel" style={{ padding: '14px', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
        <h3 className="hud-title" style={{ fontSize: '0.9rem' }}>
          <Navigation size={16} /> MISSION WAYPOINT PLANNER
        </h3>
        <div style={{ display: 'flex', gap: '6px' }}>
          <button onClick={exportMissionJSON} className="btn-tactical" style={{ padding: '4px 8px', fontSize: '0.72rem' }}>
            <Download size={12} /> EXPORT
          </button>
        </div>
      </div>

      {/* Preset Quick Loader */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
        <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>PRESETS:</span>
        <button onClick={() => loadPresetMission('SURVEY')} className="btn-tactical" style={{ padding: '2px 8px', fontSize: '0.7rem' }}>
          GRID SURVEY
        </button>
        <button onClick={() => loadPresetMission('PERIMETER')} className="btn-tactical" style={{ padding: '2px 8px', fontSize: '0.7rem' }}>
          PERIMETER PATROL
        </button>
      </div>

      {/* Waypoint List */}
      <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '8px', paddingRight: '4px' }}>
        {waypoints.map((wp, idx) => {
          const isActive = idx === activeWaypointIdx;
          return (
            <div 
              key={wp.id} 
              style={{
                background: isActive ? 'rgba(0, 240, 255, 0.12)' : 'rgba(10, 16, 28, 0.6)',
                border: isActive ? '1px solid var(--accent-cyan)' : '1px solid rgba(255,255,255,0.08)',
                borderRadius: '6px',
                padding: '8px 12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span className="font-mono" style={{ 
                  background: isActive ? 'var(--accent-cyan)' : 'rgba(255,255,255,0.1)', 
                  color: isActive ? '#060913' : '#fff',
                  width: '24px', 
                  height: '24px', 
                  borderRadius: '50%', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  fontSize: '0.72rem',
                  fontWeight: 700 
                }}>
                  {idx}
                </span>
                <div>
                  <div style={{ fontSize: '0.8rem', fontWeight: 600, color: isActive ? 'var(--accent-cyan)' : '#fff' }}>
                    {wp.label} {isActive && <span className="badge badge-cyan" style={{ fontSize: '0.6rem', marginLeft: '6px' }}>TARGET</span>}
                  </div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }} className="font-mono">
                    {wp.lat.toFixed(4)}, {wp.lng.toFixed(4)}
                  </div>
                </div>
              </div>

              {/* Alt editor & Delete */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
                  <span>ALT:</span>
                  <input 
                    type="number" 
                    value={wp.alt} 
                    onChange={(e) => updateAltitude(wp.id, e.target.value)}
                    style={{
                      width: '45px',
                      background: 'rgba(0,0,0,0.5)',
                      border: '1px solid var(--border-color)',
                      color: '#fff',
                      borderRadius: '4px',
                      padding: '2px 4px',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.75rem',
                      textAlign: 'center'
                    }}
                  />
                  <span>m</span>
                </div>

                {waypoints.length > 1 && (
                  <button 
                    onClick={() => removeWaypoint(wp.id)}
                    style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}
                    title="Remove Waypoint"
                  >
                    <Trash2 size={14} hover color="var(--accent-red)" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
