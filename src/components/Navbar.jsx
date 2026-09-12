import React from 'react';
import { 
  ShieldAlert, 
  Radio, 
  Wifi, 
  BatteryCharging, 
  Play, 
  Pause, 
  Navigation, 
  Power, 
  AlertTriangle,
  RotateCcw
} from 'lucide-react';

export default function Navbar({ 
  telemetry, 
  isSimulating, 
  setIsSimulating, 
  toggleArm, 
  triggerRTL, 
  changeMode 
}) {
  const formatTime = (totalSeconds) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <header className="glass-panel" style={{ padding: '12px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
      {/* Brand & UAV Identifier */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
        <div style={{
          width: '38px',
          height: '38px',
          borderRadius: '8px',
          background: 'linear-gradient(135deg, #00f0ff 0%, #9d4edf 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 0 15px rgba(0, 240, 255, 0.4)'
        }}>
          <ShieldAlert size={22} color="#060913" strokeWidth={2.5} />
        </div>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <h1 className="hud-title" style={{ fontSize: '1.25rem' }}>AERODEFENSE GCS</h1>
            <span className="badge badge-cyan">CTTPL DEFENSE</span>
          </div>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>
            MAVLink v2.0 • UAV Quad-Rotor #AF-9042 • Sector: NCR-North
          </p>
        </div>
      </div>

      {/* Telemetry Status Bar */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        {/* Link Quality */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem' }}>
          <Wifi size={16} color="var(--accent-cyan)" />
          <div>
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.72rem', display: 'block' }}>LINK QUALITY</span>
            <span className="font-mono" style={{ color: 'var(--accent-cyan)', fontWeight: 600 }}>{telemetry.rssi}% ({telemetry.satellites} SAT)</span>
          </div>
        </div>

        {/* Flight Mode */}
        <div>
          <span style={{ color: 'var(--text-secondary)', fontSize: '0.72rem', display: 'block' }}>MODE</span>
          <span className={`badge ${telemetry.mode === 'RTL' ? 'badge-red' : 'badge-green'}`}>
            {telemetry.mode}
          </span>
        </div>

        {/* Armed Status */}
        <div>
          <span style={{ color: 'var(--text-secondary)', fontSize: '0.72rem', display: 'block' }}>STATE</span>
          <span className={`badge ${telemetry.isArmed ? 'badge-red pulse-red' : 'badge-yellow'}`}>
            {telemetry.isArmed ? 'ARMED' : 'DISARMED'}
          </span>
        </div>

        {/* Flight Time */}
        <div>
          <span style={{ color: 'var(--text-secondary)', fontSize: '0.72rem', display: 'block' }}>AIR TIME</span>
          <span className="font-mono" style={{ color: '#fff', fontWeight: 700, fontSize: '0.95rem' }}>
            {formatTime(telemetry.flightTime)}
          </span>
        </div>
      </div>

      {/* Action Controls */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <button 
          onClick={() => setIsSimulating(!isSimulating)}
          className="btn-tactical"
          title={isSimulating ? "Pause Simulation Stream" : "Resume Simulation Stream"}
        >
          {isSimulating ? <Pause size={14} /> : <Play size={14} />}
          {isSimulating ? 'PAUSE' : 'PLAY'}
        </button>

        <button 
          onClick={toggleArm}
          className={`btn-tactical ${telemetry.isArmed ? 'btn-warning' : ''}`}
        >
          <Power size={14} />
          {telemetry.isArmed ? 'DISARM' : 'ARM MOTORS'}
        </button>

        <button 
          onClick={triggerRTL}
          className="btn-tactical btn-danger pulse-red"
        >
          <RotateCcw size={14} />
          RTL (EMERGENCY)
        </button>
      </div>
    </header>
  );
}
