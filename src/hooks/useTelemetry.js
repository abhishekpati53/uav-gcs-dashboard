import { useState, useEffect, useRef } from 'react';

// Default initial telemetry state
const initialTelemetry = {
  // Navigation & GPS
  latitude: 28.6139, // New Delhi default coords (matching CTTPL region)
  longitude: 77.2090,
  altitude: 145.2, // meters
  relativeAlt: 120.5, // meters above home
  groundSpeed: 18.4, // m/s
  airSpeed: 19.1, // m/s
  climbRate: 0.8, // m/s
  heading: 42, // degrees

  // Attitude (Orientation)
  pitch: 3.2, // degrees
  roll: -1.8, // degrees
  yaw: 42.0, // degrees

  // Power & Battery
  batteryPct: 84,
  batteryVoltage: 22.8, // 6S LiPo
  batteryCurrent: 14.5, // Amps
  cellVoltage: 3.80,

  // Connectivity & Link
  rssi: 94, // %
  satellites: 18,
  hdop: 0.8,
  linkQuality: 98, // %
  mode: 'GUIDED', // MANUAL, GUIDED, AUTO, RTL (Return to Launch), LOITER
  isArmed: true,

  // Hardware Status
  motorStatus: [100, 98, 99, 100],
  temperature: 38.5, // C

  // Flight Stats
  flightTime: 425, // seconds
  distanceFromHome: 340, // meters
};

export function useTelemetry() {
  const [telemetry, setTelemetry] = useState(initialTelemetry);
  const [isSimulating, setIsSimulating] = useState(true);
  const [waypoints, setWaypoints] = useState([
    { id: 1, lat: 28.6139, lng: 77.2090, alt: 100, label: 'TAKEOFF / HOME' },
    { id: 2, lat: 28.6185, lng: 77.2140, alt: 130, label: 'WAYPOINT 1 (Recon)' },
    { id: 3, lat: 28.6220, lng: 77.2110, alt: 150, label: 'WAYPOINT 2 (Patrol)' },
    { id: 4, lat: 28.6190, lng: 77.2030, alt: 140, label: 'WAYPOINT 3 (Surveillance)' }
  ]);
  const [activeWaypointIdx, setActiveWaypointIdx] = useState(1);
  const [alerts, setAlerts] = useState([
    { id: 1, type: 'INFO', time: '22:15:02', message: 'MAVLink telemetry link established (50 Hz).' },
    { id: 2, type: 'INFO', time: '22:15:10', message: 'UAV Quad-Rotor Armed in GUIDED mode.' },
    { id: 3, type: 'SUCCESS', time: '22:15:30', message: 'RTK GPS Fix acquired (18 satellites).' }
  ]);
  const [flightHistory, setFlightHistory] = useState([]);

  // Telemetry loop
  useEffect(() => {
    if (!isSimulating) return;

    const interval = setInterval(() => {
      setTelemetry((prev) => {
        // Target active waypoint navigation logic
        const targetWp = waypoints[activeWaypointIdx] || waypoints[0];
        
        // Calculate bearing towards target waypoint
        const dLat = targetWp.lat - prev.latitude;
        const dLng = targetWp.lng - prev.longitude;
        const dist = Math.sqrt(dLat * dLat + dLng * dLng);

        // Move slightly towards target
        const step = 0.00008 * (prev.groundSpeed / 18);
        let newLat = prev.latitude;
        let newLng = prev.longitude;

        if (dist > 0.0001) {
          newLat += (dLat / dist) * step;
          newLng += (dLng / dist) * step;
        } else {
          // Reached waypoint, move to next
          setActiveWaypointIdx((idx) => (idx + 1) % waypoints.length);
        }

        // Slight realistic oscillation in pitch, roll, speed
        const newPitch = Math.sin(Date.now() / 800) * 4.5 + (dist > 0.0001 ? 2.0 : 0);
        const newRoll = Math.cos(Date.now() / 600) * 3.5;
        const targetHeading = (Math.atan2(dLng, dLat) * (180 / Math.PI) + 360) % 360;

        // Battery slowly depleting
        const newBattery = Math.max(1, prev.batteryPct - 0.01);
        const newFlightTime = prev.flightTime + 1;

        // Push trajectory history
        setFlightHistory((hist) => {
          const updated = [...hist, [newLat, newLng]];
          return updated.slice(-120); // Keep last 120 points
        });

        // Trigger realistic alert if battery crosses threshold
        if (Math.floor(newBattery) === 20 && Math.floor(prev.batteryPct) === 21) {
          addAlert('WARNING', 'Battery Level dropped below 20%. Consider RTL.');
        }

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
    }, 200); // 5 updates per second

    return () => clearInterval(interval);
  }, [isSimulating, activeWaypointIdx, waypoints]);

  const addAlert = (type, message) => {
    const timeStr = new Date().toLocaleTimeString('en-US', { hour12: false });
    setAlerts((prev) => [
      { id: Date.now(), type, time: timeStr, message },
      ...prev.slice(0, 49) // Keep 50 logs max
    ]);
  };

  const changeMode = (newMode) => {
    setTelemetry((prev) => ({ ...prev, mode: newMode }));
    addAlert('INFO', `Flight Mode changed to ${newMode}`);
  };

  const toggleArm = () => {
    setTelemetry((prev) => {
      const nextArmed = !prev.isArmed;
      addAlert(nextArmed ? 'WARNING' : 'INFO', nextArmed ? 'UAV Motors ARMED!' : 'UAV Motors DISARMED');
      return { ...prev, isArmed: nextArmed };
    });
  };

  const triggerRTL = () => {
    setTelemetry((prev) => ({ ...prev, mode: 'RTL' }));
    setActiveWaypointIdx(0);
    addAlert('CRITICAL', 'Emergency RETURN-TO-LAUNCH (RTL) Triggered!');
  };

  return {
    telemetry,
    setTelemetry,
    isSimulating,
    setIsSimulating,
    waypoints,
    setWaypoints,
    activeWaypointIdx,
    alerts,
    addAlert,
    flightHistory,
    changeMode,
    toggleArm,
    triggerRTL,
  };
}
