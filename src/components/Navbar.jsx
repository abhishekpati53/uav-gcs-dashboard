import React from 'react';
import { 
  ShieldAlert, 
  Wifi, 
  Play, 
  Pause, 
  Power, 
  RotateCcw,
  Gamepad2,
  Volume2,
  VolumeX,
  Radio,
  Lock
} from 'lucide-react';

export default function Navbar({ 
  telemetry, 
  isSimulating, 
  setIsSimulating, 
  manualControl,
  setManualControl,
  voiceEnabled,
  setVoiceEnabled,
  toggleArm, 
  triggerRTL, 
}) {
  const formatTime = (totalSeconds) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <header className="glass-panel" style={{ padding: '12px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
      {/* Brand & Military Identifier */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
        <div style={{
          width: '42px',
          height: '42px',
          borderRadius: '8px',
          background: 'linear-gradient(135deg, #00f0ff 0%, #ff3366 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 0 15px rgba(0, 240, 255, 0.4)'
        }}>
          <ShieldAlert size={24} color="#060913" strokeWidth={2.5} />
        </div>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <h1 className="hud-title" style={{ fontSize: '1.25rem' }}>AERODEFENSE GCS</h1>
            <span className="badge badge-red">CTTPL DEFENSE SYSTEMS</span>
            <span className="badge badge-cyan" style={{ fontSize: '0.65rem' }}><Lock size={10} style={{ marginRight: '3px' }} /> MIL-STD-188</span>
          </div>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>
            INDIAN ARMED FORCES RECON WING • CALLSIGN: SQUADRON 14 • SECTOR: NCR-NORTH
          </p>
        </div>
      </div>

      {/* Telemetry Status Bar */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        {/* Link Quality */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem' }}>
          <Wifi size={16} color="var(--accent-cyan)" />
          <div>
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.72rem', display: 'block' }}>DATALINK (RF 900MHz)</span>
            <span className="font-mono" style={{ color: 'var(--accent-cyan)', fontWeight: 600 }}>{telemetry.rssi}% ({telemetry.satellites} SATS RTK)</span>
          </div>
        </div>

        {/* DEFCON Level */}
        <div>
          <span style={{ color: 'var(--text-secondary)', fontSize: '0.72rem', display: 'block' }}>DEFCON LEVEL</span>
          <span className="badge badge-yellow">
            {telemetry.defcon}
          </span>
        </div>

        {/* Armed Status */}
        <div>
          <span style={{ color: 'var(--text-secondary)', fontSize: '0.72rem', display: 'block' }}>WEAPONS & MOTORS</span>
          <span className={`badge ${telemetry.isArmed ? 'badge-red pulse-red' : 'badge-yellow'}`}>
            {telemetry.isArmed ? 'ARMED' : 'DISARMED'}
          </span>
        </div>

        {/* Flight Time */}
        <div>
          <span style={{ color: 'var(--text-secondary)', fontSize: '0.72rem', display: 'block' }}>MISSION TIME</span>
          <span className="font-mono" style={{ color: '#fff', fontWeight: 700, fontSize: '0.95rem' }}>
            {formatTime(telemetry.flightTime)}
          </span>
        </div>
      </div>

      {/* Action Controls */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <button 
          onClick={() => setVoiceEnabled(!voiceEnabled)}
          className={`btn-tactical ${voiceEnabled ? '' : 'btn-warning'}`}
          title={voiceEnabled ? "Mute Tactical Voice" : "Enable Tactical Voice"}
        >
          {voiceEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
          {voiceEnabled ? 'VOICE ON' : 'MUTED'}
        </button>

        <button 
          onClick={() => setManualControl(!manualControl)}
          className={`btn-tactical ${manualControl ? 'btn-warning pulse-cyan' : ''}`}
          title="Manual Flight Control Mode (WASD)"
        >
          <Gamepad2 size={14} />
          {manualControl ? 'WASD MANUAL ON' : 'WASD CONTROL'}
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
