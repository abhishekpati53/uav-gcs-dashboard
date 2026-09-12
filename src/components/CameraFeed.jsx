import React, { useState, useEffect } from 'react';
import { Camera, Video, Zap, Maximize2, ShieldAlert, Target } from 'lucide-react';

export default function CameraFeed({ pitch, roll, heading }) {
  const [feedMode, setFeedMode] = useState('THERMAL'); // OPTICAL vs THERMAL FLIR
  const [targetPos, setTargetPos] = useState({ x: 50, y: 45 });

  // Simulate target movement inside video feed
  useEffect(() => {
    const interval = setInterval(() => {
      setTargetPos({
        x: 50 + Math.sin(Date.now() / 900) * 12,
        y: 45 + Math.cos(Date.now() / 1100) * 8,
      });
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="glass-panel" style={{ padding: '12px', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
        <h3 className="hud-title" style={{ fontSize: '0.9rem' }}>
          <Video size={16} /> LIVE UAV OPTICAL / FLIR STREAM
        </h3>
        <div style={{ display: 'flex', gap: '6px' }}>
          <button 
            onClick={() => setFeedMode('OPTICAL')} 
            className={`btn-tactical ${feedMode === 'OPTICAL' ? '' : 'btn-warning'}`}
            style={{ padding: '2px 8px', fontSize: '0.7rem' }}
          >
            EO OPTICAL
          </button>
          <button 
            onClick={() => setFeedMode('THERMAL')} 
            className={`btn-tactical ${feedMode === 'THERMAL' ? '' : 'btn-warning'}`}
            style={{ padding: '2px 8px', fontSize: '0.7rem' }}
          >
            FLIR THERMAL
          </button>
        </div>
      </div>

      {/* Video Viewport Container */}
      <div style={{
        flex: 1,
        position: 'relative',
        borderRadius: '8px',
        overflow: 'hidden',
        background: feedMode === 'THERMAL' 
          ? 'radial-gradient(circle at center, #1b003a 0%, #030008 100%)' 
          : 'linear-gradient(180deg, #101c2e 0%, #080d16 100%)',
        border: '1px solid var(--border-color)',
        minHeight: '180px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        {/* Animated Thermal Noise / Terrain Background Grid */}
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: feedMode === 'THERMAL'
            ? 'radial-gradient(circle at 40% 40%, rgba(255, 51, 102, 0.2) 0%, transparent 50%), radial-gradient(circle at 70% 60%, rgba(0, 240, 255, 0.15) 0%, transparent 60%)'
            : 'radial-gradient(circle at 50% 50%, rgba(0, 255, 102, 0.1) 0%, transparent 70%)',
          opacity: 0.8
        }} />

        {/* Dynamic AI Target Tracking Box */}
        <div style={{
          position: 'absolute',
          top: `${targetPos.y}%`,
          left: `${targetPos.x}%`,
          transform: 'translate(-50%, -50%)',
          width: '70px',
          height: '70px',
          border: '2px stroke var(--accent-red)',
          borderStyle: 'dashed',
          borderRadius: '4px',
          borderColor: 'var(--accent-red)',
          boxShadow: '0 0 15px rgba(255, 51, 102, 0.6)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '2px',
          transition: 'all 0.1s linear'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ width: '8px', height: '8px', borderTop: '2px solid #ff3366', borderLeft: '2px solid #ff3366' }}></span>
            <span style={{ width: '8px', height: '8px', borderTop: '2px solid #ff3366', borderRight: '2px solid #ff3366' }}></span>
          </div>
          <div style={{ textAlign: 'center', fontSize: '0.6rem', color: '#ff3366', fontFamily: 'var(--font-mono)', fontWeight: 'bold' }}>
            LOCK 88.4%
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ width: '8px', height: '8px', borderBottom: '2px solid #ff3366', borderLeft: '2px solid #ff3366' }}></span>
            <span style={{ width: '8px', height: '8px', borderBottom: '2px solid #ff3366', borderRight: '2px solid #ff3366' }}></span>
          </div>
        </div>

        {/* Center Camera HUD Crosshairs */}
        <div style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          pointerEvents: 'none'
        }}>
          <Target size={40} color="var(--accent-cyan)" strokeWidth={1} style={{ opacity: 0.5 }} />
        </div>

        {/* Video Overlay Specs */}
        <div style={{ position: 'absolute', top: '10px', left: '10px', fontSize: '0.7rem', color: 'var(--accent-cyan)' }} className="font-mono">
          <span style={{ display: 'inline-block', width: '8px', height: '8px', background: '#ff3366', borderRadius: '50%', marginRight: '6px' }}></span>
          REC 1080P60 H.265 | CAM GIMBAL: -32° PITCH
        </div>

        <div style={{ position: 'absolute', bottom: '10px', right: '10px', fontSize: '0.7rem', color: 'var(--text-secondary)' }} className="font-mono">
          ZOOM 4.2X | NUC CALIB: OK
        </div>
      </div>
    </div>
  );
}
