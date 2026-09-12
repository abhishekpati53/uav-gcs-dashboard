import React, { useRef, useEffect } from 'react';
import { Radar, Radio, ShieldAlert, Zap, AlertTriangle } from 'lucide-react';

export default function CounterDroneRadar({ radarSweepAngle, threatContacts, triggerJammer }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    const cx = w / 2;
    const cy = h / 2;
    const r = Math.min(w, h) / 2 - 10;

    ctx.clearRect(0, 0, w, h);

    // Background circle
    ctx.fillStyle = '#060a14';
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();

    // Radar concentric grid rings (200m, 500m, 1km, 2km)
    ctx.strokeStyle = 'rgba(0, 240, 255, 0.25)';
    ctx.lineWidth = 1;
    [0.25, 0.5, 0.75, 1].forEach((scale) => {
      ctx.beginPath();
      ctx.arc(cx, cy, r * scale, 0, Math.PI * 2);
      ctx.stroke();
    });

    // Crosshair axes
    ctx.beginPath();
    ctx.moveTo(cx - r, cy); ctx.lineTo(cx + r, cy);
    ctx.moveTo(cx, cy - r); ctx.lineTo(cx, cy + r);
    ctx.stroke();

    // Polar Radar Sweep Arc
    const sweepRad = (radarSweepAngle * Math.PI) / 180;
    const sweepGradient = ctx.createConicGradient(sweepRad, cx, cy);
    sweepGradient.addColorStop(0, 'rgba(0, 255, 102, 0.4)');
    sweepGradient.addColorStop(0.15, 'rgba(0, 255, 102, 0.05)');
    sweepGradient.addColorStop(1, 'transparent');

    ctx.fillStyle = sweepGradient;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();

    // Sweep Line
    ctx.strokeStyle = '#00ff66';
    ctx.lineWidth = 2;
    ctx.shadowColor = '#00ff66';
    ctx.shadowBlur = 8;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(sweepRad) * r, cy + Math.sin(sweepRad) * r);
    ctx.stroke();
    ctx.shadowBlur = 0;

    // Draw Threat Contacts Blips
    threatContacts.forEach((contact, i) => {
      const angle = (i * 120 + 45) * (Math.PI / 180);
      const distRatio = 0.55 + i * 0.25;
      const tx = cx + Math.cos(angle) * r * distRatio;
      const ty = cy + Math.sin(angle) * r * distRatio;

      ctx.fillStyle = contact.iff === 'HOSTILE' ? '#ff3366' : '#ffb700';
      ctx.shadowColor = contact.iff === 'HOSTILE' ? '#ff3366' : '#ffb700';
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.arc(tx, ty, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      // Contact Label
      ctx.fillStyle = '#fff';
      ctx.font = '9px "JetBrains Mono", monospace';
      ctx.fillText(`${contact.id} (${contact.iff})`, tx + 8, ty + 3);
    });

  }, [radarSweepAngle, threatContacts]);

  return (
    <div className="glass-panel" style={{ padding: '12px', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
        <h3 className="hud-title" style={{ fontSize: '0.9rem' }}>
          <Radar size={16} /> COUNTER-DRONE RADAR SWEEP
        </h3>
        <span className="badge badge-red pulse-red">DEFCON 2</span>
      </div>

      <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '16px' }}>
        {/* Canvas Radar */}
        <canvas ref={canvasRef} width={180} height={180} style={{ borderRadius: '50%', border: '1px solid var(--border-color)' }} />

        {/* Threat Contacts List & Jammer */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }} className="font-mono">
            RADAR contacts: <strong style={{ color: 'var(--accent-red)' }}>{threatContacts.length} ACTIVE THREATS</strong>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {threatContacts.map((c) => (
              <div 
                key={c.id} 
                style={{ 
                  background: 'rgba(255, 51, 102, 0.1)', 
                  border: '1px solid rgba(255, 51, 102, 0.3)', 
                  padding: '4px 8px', 
                  borderRadius: '4px',
                  display: 'flex',
                  justify: 'space-between',
                  alignItems: 'center',
                  fontSize: '0.7rem'
                }}
                className="font-mono"
              >
                <div>
                  <span style={{ color: '#ff3366', fontWeight: 'bold' }}>[{c.id}]</span> {c.type}
                </div>
                <span style={{ color: 'var(--text-secondary)' }}>{c.range}</span>
              </div>
            ))}
          </div>

          {/* Jammer Trigger */}
          <button 
            onClick={triggerJammer}
            className="btn-tactical btn-danger pulse-red"
            style={{ width: '100%', marginTop: '4px', padding: '6px', justifyContent: 'center' }}
          >
            <Zap size={14} /> ACTIVATE RF JAMMER
          </button>
        </div>
      </div>
    </div>
  );
}
