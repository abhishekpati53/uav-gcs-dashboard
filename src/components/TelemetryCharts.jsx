import React from 'react';
import { LineChart, Activity } from 'lucide-react';

export default function TelemetryCharts({ flightHistory, currentAlt, currentSpeed, currentBattery }) {
  // Simple sparkline renderer
  const renderSparkline = (dataPoints, color) => {
    if (!dataPoints || dataPoints.length < 2) return null;
    const width = 280;
    const height = 45;

    const min = Math.min(...dataPoints) * 0.95;
    const max = Math.max(...dataPoints) * 1.05 || 1;

    const points = dataPoints.map((val, idx) => {
      const x = (idx / (dataPoints.length - 1)) * width;
      const y = height - ((val - min) / (max - min)) * height;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    }).join(' ');

    return (
      <svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`}>
        <polyline
          fill="none"
          stroke={color}
          strokeWidth="2"
          points={points}
        />
      </svg>
    );
  };

  // Mock recent data series from history length
  const altSeries = flightHistory.map((_, i) => currentAlt + Math.sin(i / 2) * 5);
  const speedSeries = flightHistory.map((_, i) => currentSpeed + Math.cos(i / 3) * 2);

  return (
    <div className="glass-panel" style={{ padding: '12px', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
        <h3 className="hud-title" style={{ fontSize: '0.9rem' }}>
          <Activity size={16} /> REALTIME TELEMETRY GRAPHING
        </h3>
        <span className="badge badge-cyan">MAVLINK TELEMETRY STREAM</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', flex: 1 }}>
        {/* Altitude Graph */}
        <div style={{ background: 'rgba(10, 16, 28, 0.6)', padding: '10px', borderRadius: '6px', border: '1px solid rgba(255,255,255,0.05)' }}>
          <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', display: 'flex', justifyContent: 'space-between' }}>
            <span>ALTITUDE HISTORY (m)</span>
            <span className="font-mono" style={{ color: 'var(--accent-cyan)' }}>{currentAlt}m</span>
          </div>
          {renderSparkline(altSeries.length > 2 ? altSeries : [currentAlt, currentAlt+1, currentAlt], '#00f0ff')}
        </div>

        {/* Speed Graph */}
        <div style={{ background: 'rgba(10, 16, 28, 0.6)', padding: '10px', borderRadius: '6px', border: '1px solid rgba(255,255,255,0.05)' }}>
          <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', display: 'flex', justifyContent: 'space-between' }}>
            <span>GROUNDSPEED (m/s)</span>
            <span className="font-mono" style={{ color: 'var(--accent-green)' }}>{currentSpeed} m/s</span>
          </div>
          {renderSparkline(speedSeries.length > 2 ? speedSeries : [currentSpeed, currentSpeed+1, currentSpeed], '#00ff66')}
        </div>
      </div>
    </div>
  );
}
