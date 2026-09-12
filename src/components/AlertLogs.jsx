import React, { useState } from 'react';
import { AlertCircle, Bell, CheckCircle, Info, ShieldAlert, Volume2, VolumeX } from 'lucide-react';

export default function AlertLogs({ alerts }) {
  const [filter, setFilter] = useState('ALL');
  const [soundEnabled, setSoundEnabled] = useState(true);

  const filteredAlerts = filter === 'ALL' ? alerts : alerts.filter(a => a.type === filter);

  const getAlertIcon = (type) => {
    switch (type) {
      case 'CRITICAL': return <ShieldAlert size={14} color="var(--accent-red)" />;
      case 'WARNING': return <AlertCircle size={14} color="var(--accent-yellow)" />;
      case 'SUCCESS': return <CheckCircle size={14} color="var(--accent-green)" />;
      default: return <Info size={14} color="var(--accent-cyan)" />;
    }
  };

  const getBadgeClass = (type) => {
    switch (type) {
      case 'CRITICAL': return 'badge-red';
      case 'WARNING': return 'badge-yellow';
      case 'SUCCESS': return 'badge-green';
      default: return 'badge-cyan';
    }
  };

  return (
    <div className="glass-panel" style={{ padding: '12px', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
        <h3 className="hud-title" style={{ fontSize: '0.9rem' }}>
          <Bell size={16} /> TACTICAL EVENT LOGS
        </h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <button 
            onClick={() => setSoundEnabled(!soundEnabled)}
            style={{ background: 'none', border: 'none', color: soundEnabled ? 'var(--accent-cyan)' : 'var(--text-muted)', cursor: 'pointer' }}
            title="Toggle Audio Warnings"
          >
            {soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
          </button>
        </div>
      </div>

      {/* Severity Filter Tabs */}
      <div style={{ display: 'flex', gap: '4px', marginBottom: '8px' }}>
        {['ALL', 'CRITICAL', 'WARNING', 'INFO'].map((f) => (
          <button 
            key={f}
            onClick={() => setFilter(f)}
            className={`btn-tactical ${filter === f ? '' : 'btn-warning'}`}
            style={{ padding: '2px 8px', fontSize: '0.65rem' }}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Event Scroll Feed */}
      <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '6px', paddingRight: '4px' }}>
        {filteredAlerts.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '20px 0', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
            No alerts matching filter.
          </div>
        ) : (
          filteredAlerts.map((alert) => (
            <div 
              key={alert.id}
              style={{
                background: 'rgba(10, 16, 28, 0.7)',
                borderLeft: `3px solid ${
                  alert.type === 'CRITICAL' ? 'var(--accent-red)' :
                  alert.type === 'WARNING' ? 'var(--accent-yellow)' :
                  alert.type === 'SUCCESS' ? 'var(--accent-green)' : 'var(--accent-cyan)'
                }`,
                padding: '6px 10px',
                borderRadius: '4px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '0.78rem'
              }}
            >
              {getAlertIcon(alert.type)}
              <span className="font-mono" style={{ color: 'var(--text-secondary)', fontSize: '0.7rem' }}>
                [{alert.time}]
              </span>
              <span style={{ flex: 1, color: '#fff' }}>
                {alert.message}
              </span>
              <span className={`badge ${getBadgeClass(alert.type)}`} style={{ fontSize: '0.6rem' }}>
                {alert.type}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
