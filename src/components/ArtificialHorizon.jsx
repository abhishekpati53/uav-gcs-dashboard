import React, { useRef, useEffect } from 'react';
import { Compass, Eye } from 'lucide-react';

export default function ArtificialHorizon({ pitch, roll, heading, altitude, speed }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;
    const cx = width / 2;
    const cy = height / 2;

    ctx.save();
    ctx.clearRect(0, 0, width, height);

    // Dark background clip
    ctx.fillStyle = '#060a14';
    ctx.fillRect(0, 0, width, height);

    // Save for Horizon Rotation (Roll & Pitch)
    ctx.save();
    ctx.translate(cx, cy);

    // Roll angle rotation
    const rollRad = (roll * Math.PI) / 180;
    ctx.rotate(-rollRad);

    // Pitch translation offset (pixels per pitch degree)
    const pitchOffset = pitch * 4;

    // Sky & Ground Colors
    const skyGradient = ctx.createLinearGradient(0, -height, 0, pitchOffset);
    skyGradient.addColorStop(0, '#0f2b48');
    skyGradient.addColorStop(1, '#1e4870');

    const groundGradient = ctx.createLinearGradient(0, pitchOffset, 0, height);
    groundGradient.addColorStop(0, '#3a2312');
    groundGradient.addColorStop(1, '#1b0e06');

    // Sky rectangle
    ctx.fillStyle = skyGradient;
    ctx.fillRect(-width, -height * 2, width * 2, height * 2 + pitchOffset);

    // Ground rectangle
    ctx.fillStyle = groundGradient;
    ctx.fillRect(-width, pitchOffset, width * 2, height * 2);

    // Artificial Horizon Line
    ctx.strokeStyle = '#00f0ff';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-width, pitchOffset);
    ctx.lineTo(width, pitchOffset);
    ctx.stroke();

    // Pitch Ladder Lines (+10, +20, -10, -20)
    ctx.strokeStyle = 'rgba(0, 240, 255, 0.7)';
    ctx.fillStyle = '#00f0ff';
    ctx.font = '10px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.lineWidth = 1.5;

    for (let deg = -30; deg <= 30; deg += 10) {
      if (deg === 0) continue;
      const lineY = pitchOffset - deg * 4;
      if (lineY > -height / 2 + 30 && lineY < height / 2 - 30) {
        const lineWidth = deg % 20 === 0 ? 50 : 30;
        ctx.beginPath();
        ctx.moveTo(-lineWidth, lineY);
        ctx.lineTo(lineWidth, lineY);
        ctx.stroke();

        ctx.fillText(`${deg}°`, lineWidth + 14, lineY + 3);
        ctx.fillText(`${deg}°`, -lineWidth - 14, lineY + 3);
      }
    }

    ctx.restore(); // Restore horizon rotation

    // Static Crosshair / Aircraft Reference Symbol
    ctx.strokeStyle = '#00ff66';
    ctx.lineWidth = 3;
    ctx.shadowColor = 'rgba(0, 255, 102, 0.6)';
    ctx.shadowBlur = 8;

    // Left wing
    ctx.beginPath();
    ctx.moveTo(cx - 45, cy);
    ctx.lineTo(cx - 15, cy);
    ctx.lineTo(cx - 15, cy + 8);
    ctx.stroke();

    // Right wing
    ctx.beginPath();
    ctx.moveTo(cx + 15, cy);
    ctx.lineTo(cx + 45, cy);
    ctx.lineTo(cx + 45, cy + 8);
    ctx.stroke();

    // Center dot
    ctx.beginPath();
    ctx.arc(cx, cy, 3, 0, Math.PI * 2);
    ctx.fillStyle = '#00ff66';
    ctx.fill();

    ctx.shadowBlur = 0; // Reset shadow

    // Airspeed Tape (Left overlay)
    ctx.fillStyle = 'rgba(10, 16, 28, 0.8)';
    ctx.fillRect(10, 30, 45, height - 60);
    ctx.strokeStyle = 'rgba(0, 240, 255, 0.3)';
    ctx.strokeRect(10, 30, 45, height - 60);

    ctx.fillStyle = '#00f0ff';
    ctx.font = '10px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('SPD m/s', 32, 22);

    ctx.fillStyle = '#fff';
    ctx.font = '12px "JetBrains Mono", monospace';
    ctx.fillText(speed.toFixed(1), 32, cy + 4);

    // Altitude Tape (Right overlay)
    ctx.fillStyle = 'rgba(10, 16, 28, 0.8)';
    ctx.fillRect(width - 55, 30, 45, height - 60);
    ctx.strokeStyle = 'rgba(0, 240, 255, 0.3)';
    ctx.strokeRect(width - 55, 30, 45, height - 60);

    ctx.fillStyle = '#00f0ff';
    ctx.font = '10px "JetBrains Mono", monospace';
    ctx.fillText('ALT m', width - 32, 22);

    ctx.fillStyle = '#fff';
    ctx.font = '12px "JetBrains Mono", monospace';
    ctx.fillText(altitude.toFixed(0), width - 32, cy + 4);

    // Compass Tape (Top center)
    ctx.fillStyle = 'rgba(10, 16, 28, 0.85)';
    ctx.fillRect(cx - 70, 8, 140, 24);
    ctx.strokeStyle = 'var(--accent-cyan)';
    ctx.strokeRect(cx - 70, 8, 140, 24);

    ctx.fillStyle = '#00f0ff';
    ctx.font = 'bold 12px "Chakra Petch", sans-serif';
    ctx.fillText(`HDG ${heading.toFixed(0)}°`, cx, 24);

    ctx.restore();
  }, [pitch, roll, heading, altitude, speed]);

  return (
    <div className="glass-panel" style={{ padding: '12px', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
        <h3 className="hud-title" style={{ fontSize: '0.9rem' }}>
          <Eye size={16} /> PRIMARY FLIGHT DISPLAY (PFD HUD)
        </h3>
        <span className="badge badge-green">REALTIME 60 FPS</span>
      </div>

      <div style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', overflow: 'hidden' }}>
        <canvas 
          ref={canvasRef} 
          width={320} 
          height={230} 
          style={{ borderRadius: '8px', border: '1px solid var(--border-color)', maxWidth: '100%' }}
        />
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '10px', fontSize: '0.75rem', color: 'var(--text-secondary)' }} className="font-mono">
        <span>PITCH: <strong style={{ color: '#fff' }}>{pitch}°</strong></span>
        <span>ROLL: <strong style={{ color: '#fff' }}>{roll}°</strong></span>
        <span>YAW: <strong style={{ color: '#fff' }}>{heading}°</strong></span>
      </div>
    </div>
  );
}
