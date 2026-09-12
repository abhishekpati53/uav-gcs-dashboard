# 🛸 AeroDefense GCS — Tactical UAV Ground Control & Telemetry Station

[![React](https://img.shields.io/badge/React-18.x-00f0ff?style=for-the-badge&logo=react)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-5.x-646CFF?style=for-the-badge&logo=vite)](https://vitejs.dev/)
[![Leaflet](https://img.shields.io/badge/Leaflet-GIS-00ff66?style=for-the-badge&logo=leaflet)](https://leafletjs.com/)
[![MAVLink](https://img.shields.io/badge/Protocol-MAVLink_v2.0-ffb700?style=for-the-badge)](https://mavlink.io/en/)
[![License](https://img.shields.io/badge/License-MIT-purple?style=for-the-badge)](LICENSE)

A high-performance, web-based **Ground Control Station (GCS)** & **Live Telemetry Visualization System** built for Unmanned Aerial Vehicle (UAV) monitoring, defense surveillance, and mission waypoint execution. Designed to align with tactical defense operator requirements, including live GIS mapping, primary flight display (PFD HUD), optical/FLIR target tracking simulation, and real-time MAVLink telemetry streams.

---

## 🌟 Key Features

* **🛰️ Real-Time Tactical GIS Mapping**:
  * Animated UAV flight trajectory tracking with Leaflet.js
  * Dual tile modes: Tactical Dark & High-Res Satellite Imagery
  * Interactive map click-to-add waypoint planning
  * Geofence radius perimeter visualizer (800m safety boundary)

* **🛩️ Primary Flight Display (PFD HUD)**:
  * 60 FPS HTML5 Canvas artificial horizon
  * Dynamic pitch ladder, roll angle index pointer, and heading tape
  * Real-time airspeed & MSL altitude tapes with target crosshair reticle

* **📹 EO / FLIR Thermal Camera & AI Target Tracker**:
  * Simulated electro-optical (EO) and FLIR thermal camera view
  * AI target tracking box with dynamic distance and confidence metrics
  * Camera gimbal pitch status & recording indicators

* **🗺️ Interactive Mission Waypoint Planner**:
  * Visual waypoint list editor (add, remove, adjust target altitudes)
  * Preset defense missions (Grid Survey, Perimeter Patrol)
  * Export mission flight plans to MAVLink-compatible JSON format

* **📊 Real-Time Telemetry Engine & Analytics**:
  * Live MAVLink-style telemetry generator (GPS position, battery voltage, current, cell status, RSSI link quality, satellite count, motor diagnostics)
  * Real-time SVG sparklines graphing altitude and airspeed over time
  * Tactical alert event log with severity filtering (`CRITICAL`, `WARNING`, `INFO`)

---

## 🛠️ Technology Stack

- **Frontend Core**: React 18, Vite
- **Mapping & GIS**: Leaflet.js, React Leaflet (ESRI & CartoDB tiles)
- **UI & Design System**: Modern CSS Glassmorphism, HSL Defense Color Tokens, Lucide Icons
- **HUD & Canvas**: HTML5 2D Canvas API for Primary Flight Display
- **Telemetry Simulation**: EventEmitter-driven MAVLink telemetry hook

---

## 🚀 Quick Start & Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-username/uav-gcs-dashboard.git

# 2. Navigate to project directory
cd uav-gcs-dashboard

# 3. Install dependencies
npm install

# 4. Start local development server
npm run dev
```

Open your browser at `http://localhost:5173/` to launch the Ground Control Station.

---

## 📑 Resume Highlight (For CTTPL Application)

> **AeroDefense GCS — UAV Ground Control & Telemetry System**
> * Developed an operator-facing web Ground Control Station using React, Canvas API, and Leaflet GIS.
> * Implemented a 60 FPS Primary Flight Display (PFD) HUD calculating real-time pitch, roll, yaw, and compass heading.
> * Engineered an interactive GIS mission planner supporting custom waypoints, MAVLink JSON exports, and automated geofence perimeter alerts.
> * Built a simulated telemetry stream (50 Hz) for battery, RSSI link quality, and RTK GPS fixes alongside a FLIR camera target tracking overlay.
