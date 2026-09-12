import { useState, useEffect, useRef } from 'react';

const initialTelemetry = {
  latitude: 28.6139,
  longitude: 77.2090,
  mgrs: '43RNK 2090 6139',
  altitude: 145.2,
  relativeAlt: 120.5,
  groundSpeed: 18.4,
  airSpeed: 19.1,
  climbRate: 0.8,
  heading: 42,
  pitch: 3.2,
  roll: -1.8,
  yaw: 42.0,
  batteryPct: 84,
  batteryVoltage: 22.8,
  batteryCurrent: 14.5,
  cellVoltage: 3.80,
  rssi: 94,
  satellites: 18,
  hdop: 0.8,
  linkQuality: 98,
  mode: 'GUIDED',
  isArmed: true,
  motorStatus: [100, 98, 99, 100],
  temperature: 38.5,
  flightTime: 425,
  distanceFromHome: 340,

  // Military Defense Specs
  defcon: 'DEFCON 2 - ELEVATED',
  iffStatus: 'FRIENDLY (SQUADRON 14)',
  datalink: 'MIL-STD-188 SECURE',
  counterDroneRadar: {
    status: 'ACTIVE SWEEP',
    contactsDetected: 2,
    rfJammerStatus: 'STANDBY / READY'
  }
};

export function useTelemetry() {
  const [telemetry, setTelemetry] = useState(initialTelemetry);
  const [isSimulating, setIsSimulating] = useState(true);
  const [manualControl, setManualControl] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [radarSweepAngle, setRadarSweepAngle] = useState(0);

  const [waypoints, setWaypoints] = useState([
    { id: 1, lat: 28.6139, lng: 77.2090, alt: 100, label: 'TAKEOFF / BASE HQ' },
    { id: 2, lat: 28.6185, lng: 77.2140, alt: 130, label: 'SECTOR ALPHA (BORDER)' },
    { id: 3, lat: 28.6220, lng: 77.2110, alt: 150, label: 'SECTOR BRAVO (RECON)' },
    { id: 4, lat: 28.6190, lng: 77.2030, alt: 140, label: 'SECTOR CHARLIE (PERIMETER)' }
  ]);

  const [threatContacts, setThreatContacts] = useState([
    { id: 'T-101', type: 'UNIDENTIFIED UAV', lat: 28.6240, lng: 77.2150, range: '1.2 km', iff: 'HOSTILE' },
    { id: 'T-102', type: 'MICRO-DRONE SWARM', lat: 28.6100, lng: 77.2210, range: '2.4 km', iff: 'UNKNOWN' }
  ]);

  const [activeWaypointIdx, setActiveWaypointIdx] = useState(1);
  const [alerts, setAlerts] = useState([
    { id: 1, type: 'CRITICAL', time: '23:45:00 ZULU', message: 'COUNTER-DRONE RADAR: Unidentified UAV threat detected in Sector Alpha (Range 1.2km).' },
    { id: 2, type: 'SUCCESS', time: '23:45:10 ZULU', message: 'MIL-STD-188 Encrypted Datalink Handshake Verified.' },
    { id: 3, type: 'INFO', time: '23:45:20 ZULU', message: 'UAV Quad-Rotor #AF-9042 Armed & Ready for Tactical Recon.' }
  ]);

  const [flightHistory, setFlightHistory] = useState([]);

  // Voice Alert Synthesizer
  const speakAlert = (text) => {
    if (!voiceEnabled || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.1;
      utterance.pitch = 0.85; // Slightly deeper military voice
      window.speechSynthesis.speak(utterance);
    } catch (e) {
      console.error(e);
    }
  };

  // Radar sweep angle loop
  useEffect(() => {
    const radarInt = setInterval(() => {
      setRadarSweepAngle((prev) => (prev + 6) % 360);
    }, 50);
    return () => clearInterval(radarInt);
  }, []);

  // Keyboard Flight Controls
  useEffect(() => {
    if (!manualControl) return;

    const handleKeyDown = (e) => {
      const step = 0.00015;
      setTelemetry((prev) => {
        let nLat = prev.latitude;
        let nLng = prev.longitude;
        let nAlt = prev.altitude;
        let nPitch = prev.pitch;
        let nRoll = prev.roll;
        let nHdg = prev.heading;

        if (e.key === 'w' || e.key === 'W') { nLat += step; nPitch = 6.0; }
        if (e.key === 's' || e.key === 'S') { nLat -= step; nPitch = -6.0; }
        if (e.key === 'a' || e.key === 'A') { nLng -= step; nRoll = -8.0; nHdg = (nHdg - 5 + 360) % 360; }
        if (e.key === 'd' || e.key === 'D') { nLng += step; nRoll = 8.0; nHdg = (nHdg + 5) % 360; }
        if (e.key === 'ArrowUp') { nAlt += 2; }
        if (e.key === 'ArrowDown') { nAlt = Math.max(5, nAlt - 2); }

        return {
          ...prev,
          latitude: nLat,
          longitude: nLng,
          altitude: nAlt,
          pitch: nPitch,
          roll: nRoll,
          heading: nHdg,
          mode: 'MANUAL TACTICAL'
        };
      });
    };

    const handleKeyUp = () => {
      setTelemetry((prev) => ({ ...prev, pitch: 1.0, roll: 0.0 }));
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [manualControl]);

  // Main simulation loop
  useEffect(() => {
    if (!isSimulating || manualControl) return;

    const interval = setInterval(() => {
      setTelemetry((prev) => {
        const targetWp = waypoints[activeWaypointIdx] || waypoints[0];
        const dLat = targetWp.lat - prev.latitude;
        const dLng = targetWp.lng - prev.longitude;
        const dist = Math.sqrt(dLat * dLat + dLng * dLng);

        const step = 0.00008 * (prev.groundSpeed / 18);
        let newLat = prev.latitude;
        let newLng = prev.longitude;

        if (dist > 0.0001) {
          newLat += (dLat / dist) * step;
          newLng += (dLng / dist) * step;
        } else {
          setActiveWaypointIdx((idx) => (idx + 1) % waypoints.length);
        }

        const newPitch = Math.sin(Date.now() / 800) * 4.5 + (dist > 0.0001 ? 2.0 : 0);
        const newRoll = Math.cos(Date.now() / 600) * 3.5;
        const targetHeading = (Math.atan2(dLng, dLat) * (180 / Math.PI) + 360) % 360;

        const newBattery = Math.max(1, prev.batteryPct - 0.01);
        const newFlightTime = prev.flightTime + 1;

        setFlightHistory((hist) => {
          const updated = [...hist, [newLat, newLng]];
          return updated.slice(-120);
        });

        return {
          ...prev,
          latitude: newLat,
          longitude: newLng,
          pitch: parseFloat(newPitch.toFixed(1)),
          roll: parseFloat(newRoll.toFixed(1)),
          yaw: parseFloat(targetHeading.toFixed(1)),
          heading: parseFloat(targetHeading.toFixed(1)),
          altitude: parseFloat((targetWp.alt + Math.sin(Date.now() / 1500) * 2).toFixed(1)),
          groundSpeed: parseFloat((18.0 + Math.sin(Date.now() / 700) * 1.5).toFixed(1)),
          airSpeed: parseFloat((18.8 + Math.cos(Date.now() / 900) * 1.2).toFixed(1)),
          batteryPct: parseFloat(newBattery.toFixed(1)),
          flightTime: newFlightTime,
        };
      });
    }, 100);

    return () => clearInterval(interval);
  }, [isSimulating, manualControl, activeWaypointIdx, waypoints]);

  const addAlert = (type, message) => {
    const timeStr = new Date().toISOString().substring(11, 19) + ' ZULU';
    setAlerts((prev) => [
      { id: Date.now(), type, time: timeStr, message },
      ...prev.slice(0, 49)
    ]);
    speakAlert(message);
  };

  const changeMode = (newMode) => {
    setTelemetry((prev) => ({ ...prev, mode: newMode }));
    addAlert('INFO', `Flight Mode changed to ${newMode}`);
  };

  const toggleArm = () => {
    setTelemetry((prev) => {
      const nextArmed = !prev.isArmed;
      addAlert(nextArmed ? 'WARNING' : 'INFO', nextArmed ? 'UAV Weapons System & Motors ARMED' : 'UAV Weapons System & Motors DISARMED');
      return { ...prev, isArmed: nextArmed };
    });
  };

  const triggerRTL = () => {
    setTelemetry((prev) => ({ ...prev, mode: 'RTL (EMERGENCY)' }));
    setActiveWaypointIdx(0);
    addAlert('CRITICAL', 'EMERGENCY PROTOCOL: Return To Base HQ Initiated');
  };

  const triggerJammer = () => {
    addAlert('CRITICAL', 'COUNTER-DRONE JAMMER ACTIVATED: RF 2.4GHz / 5.8GHz Disrupted!');
  };

  return {
    telemetry,
    setTelemetry,
    isSimulating,
    setIsSimulating,
    manualControl,
    setManualControl,
    voiceEnabled,
    setVoiceEnabled,
    radarSweepAngle,
    threatContacts,
    waypoints,
    setWaypoints,
    activeWaypointIdx,
    alerts,
    addAlert,
    flightHistory,
    changeMode,
    toggleArm,
    triggerRTL,
    triggerJammer
  };
}
