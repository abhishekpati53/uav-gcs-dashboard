import React from 'react';
import { useTelemetry } from './hooks/useTelemetry';
import Navbar from './components/Navbar';
import ArtificialHorizon from './components/ArtificialHorizon';
import TacticalMap from './components/TacticalMap';
import TelemetryGauges from './components/TelemetryGauges';
import MissionPlanner from './components/MissionPlanner';
import CameraFeed from './components/CameraFeed';
import AlertLogs from './components/AlertLogs';
import TelemetryCharts from './components/TelemetryCharts';
import Footer from './components/Footer';

export default function App() {
  const {
    telemetry,
    isSimulating,
    setIsSimulating,
    waypoints,
    setWaypoints,
    activeWaypointIdx,
    alerts,
    flightHistory,
    toggleArm,
    triggerRTL,
    changeMode,
  } = useTelemetry();

  const handleAddWaypoint = (lat, lng) => {
    const newId = Date.now();
    setWaypoints((prev) => [
      ...prev,
      {
        id: newId,
        lat,
        lng,
        alt: 120,
        label: `WAYPOINT ${prev.length}`
      }
    ]);
  };

  return (
    <div style={{ padding: '16px', maxWidth: '1600px', margin: '0 auto', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Top Navbar */}
      <Navbar 
        telemetry={telemetry}
        isSimulating={isSimulating}
        setIsSimulating={setIsSimulating}
        toggleArm={toggleArm}
        triggerRTL={triggerRTL}
        changeMode={changeMode}
      />

      {/* Main Tactical Grid */}
      <main style={{ display: 'flex', flexDirection: 'column', gap: '16px', flex: 1 }}>
        {/* Top Metric Cards */}
        <TelemetryGauges telemetry={telemetry} />

        {/* Middle Section: GIS Map (Left) + PFD HUD & Camera (Right) */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: '16px', minHeight: '440px' }}>
          {/* Tactical GIS Flight Map */}
          <TacticalMap 
            telemetry={telemetry} 
            waypoints={waypoints}
            onAddWaypoint={handleAddWaypoint}
            flightHistory={flightHistory}
          />

          {/* Right Column: PFD HUD + Camera Stream */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ flex: 1 }}>
              <ArtificialHorizon 
                pitch={telemetry.pitch}
                roll={telemetry.roll}
                heading={telemetry.heading}
                altitude={telemetry.altitude}
                speed={telemetry.groundSpeed}
              />
            </div>
            <div style={{ flex: 1 }}>
              <CameraFeed 
                pitch={telemetry.pitch}
                roll={telemetry.roll}
                heading={telemetry.heading}
              />
            </div>
          </div>
        </div>

        {/* Bottom Section: Mission Planner (Left) + Event Logs & Charts (Right) */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px', minHeight: '260px' }}>
          <MissionPlanner 
            waypoints={waypoints}
            setWaypoints={setWaypoints}
            activeWaypointIdx={activeWaypointIdx}
          />

          <AlertLogs alerts={alerts} />

          <TelemetryCharts 
            flightHistory={flightHistory}
            currentAlt={telemetry.altitude}
            currentSpeed={telemetry.groundSpeed}
            currentBattery={telemetry.batteryPct}
          />
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
