import React from 'react';
import { 
  Gauge, 
  BatteryCharging, 
  Wind, 
  Satellite, 
  Zap, 
  Cpu, 
  Activity,
  ArrowUpRight
} from 'lucide-react';

export default function TelemetryGauges({ telemetry }) {
  const getBatteryColor = (pct) => {
    if (pct > 50) return 'var(--accent-green)';
    if (pct > 20) return 'var(--accent-yellow)';
    return 'var(--accent-red)';
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px' }}>
      {/* Altitude Card */}
      <div className="glass-panel" style={{ padding: '12px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'var(--text-secondary)', fontSize: '0.75rem' }}>
          <span>ALTITUDE (MSL)</span>
          <ArrowUpRight size={14} color="var(--accent-cyan)" />
        </div>
        <div className="font-mono" style={{ fontSize: '1.4rem', fontWeight: 700, color: '#fff', margin: '4px 0' }}>
          {telemetry.altitude} <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>m</span>
        </div>
        <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }} className="font-mono">
          REL: <span style={{ color: 'var(--accent-cyan)' }}>{telemetry.relativeAlt}m</span> | CLIMB: {telemetry.climbRate} m/s
        </div>
      </div>

      {/* Speed Card */}
      <div className="glass-panel" style={{ padding: '12px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'var(--text-secondary)', fontSize: '0.75rem' }}>
          <span>GROUNDSPEED</span>
          <Wind size={14} color="var(--accent-cyan)" />
        </div>
        <div className="font-mono" style={{ fontSize: '1.4rem', fontWeight: 700, color: '#fff', margin: '4px 0' }}>
          {telemetry.groundSpeed} <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>m/s</span>
        </div>
        <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }} className="font-mono">
          AIRSPEED: <span style={{ color: 'var(--accent-green)' }}>{telemetry.airSpeed} m/s</span>
        </div>
      </div>

      {/* Battery Card */}
      <div className="glass-panel" style={{ padding: '12px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'var(--text-secondary)', fontSize: '0.75rem' }}>
          <span>BATTERY (6S LiPo)</span>
          <BatteryCharging size={14} color={getBatteryColor(telemetry.batteryPct)} />
        </div>
        <div className="font-mono" style={{ fontSize: '1.4rem', fontWeight: 700, color: getBatteryColor(telemetry.batteryPct), margin: '4px 0' }}>
          {telemetry.batteryPct}%
        </div>
        <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }} className="font-mono">
          {telemetry.batteryVoltage}V | {telemetry.batteryCurrent}A ({telemetry.cellVoltage}V/cell)
        </div>
      </div>

      {/* GPS Fix Card */}
      <div className="glass-panel" style={{ padding: '12px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'var(--text-secondary)', fontSize: '0.75rem' }}>
          <span>RTK GPS FIX</span>
          <Satellite size={14} color="var(--accent-green)" />
        </div>
        <div className="font-mono" style={{ fontSize: '1.4rem', fontWeight: 700, color: '#fff', margin: '4px 0' }}>
          {telemetry.satellites} <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>SATS</span>
        </div>
        <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }} className="font-mono">
          HDOP: <span style={{ color: 'var(--accent-green)' }}>{telemetry.hdop} (EXCELLENT)</span>
        </div>
      </div>

      {/* System Health Card */}
      <div className="glass-panel" style={{ padding: '12px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'var(--text-secondary)', fontSize: '0.75rem' }}>
          <span>MOTORS & TEMP</span>
          <Cpu size={14} color="var(--accent-purple)" />
        </div>
        <div className="font-mono" style={{ fontSize: '1.4rem', fontWeight: 700, color: '#fff', margin: '4px 0' }}>
          {telemetry.temperature}°C
        </div>
        <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }} className="font-mono">
          M1-M4: <span style={{ color: 'var(--accent-green)' }}>100% OK</span>
        </div>
      </div>
    </div>
  );
}
