import React from 'react';
import { Cpu, HardDrive, Radio, ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="glass-panel" style={{ marginTop: '16px', padding: '8px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }} className="font-mono">
        <span style={{ color: 'var(--accent-green)', display: 'flex', alignItems: 'center', gap: '4px' }}>
          <ShieldCheck size={14} /> CTTPL DEFENSE PROTOCOL READY
        </span>
        <span>STREAM: 50.2 Hz</span>
        <span>LATENCY: 12ms</span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }} className="font-mono">
        <span><Cpu size={12} style={{ display: 'inline', marginRight: '4px' }} /> CPU: 14%</span>
        <span><HardDrive size={12} style={{ display: 'inline', marginRight: '4px' }} /> MEM: 384 MB</span>
        <span style={{ color: 'var(--accent-cyan)' }}>Built for CTTPL Trainee Application</span>
      </div>
    </footer>
  );
}
