# 🛸 AeroDefense GCS — Full-Stack Tactical UAV Ground Control & Telemetry Station

[![React](https://img.shields.io/badge/React-18.x-00f0ff?style=for-the-badge&logo=react)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-Express_WS-00ff66?style=for-the-badge&logo=nodedotjs)](https://nodejs.org/)
[![Leaflet](https://img.shields.io/badge/Leaflet-GIS-00ff66?style=for-the-badge&logo=leaflet)](https://leafletjs.com/)
[![Protocol](https://img.shields.io/badge/Protocol-MAVLink_v2.0_WebSockets-ffb700?style=for-the-badge)](https://mavlink.io/en/)
[![License](https://img.shields.io/badge/License-MIT-purple?style=for-the-badge)](LICENSE)

A complete **Full-Stack (Front End + Back End)** Ground Control Station (GCS) and real-time MAVLink telemetry streaming platform built for UAV monitoring, defense surveillance, and tactical mission execution.

---

## 🏗️ Full-Stack Architecture

This repository contains both the **Frontend UI Console** and the **Backend Ingestion Server**:

1. **🖥️ Frontend Console (`src/`)**:
   - **Tactical GIS Mapping**: Real-time UAV flight trajectory, satellite tile toggles, and click-to-add waypoint planning (`Leaflet.js`).
   - **Primary Flight Display (PFD HUD)**: 60 FPS HTML5 Canvas HUD calculating pitch, roll, airspeed, and altitude ladders.
   - **EO / FLIR Thermal Camera**: Video HUD simulation with AI target lock boxes.
   - **Telemetry Analytics**: Real-time SVG sparklines and warning logs.

2. **⚙️ Backend Ingestion Server (`server/`)**:
   - **Node.js & Express REST APIs**: Handlers for telemetry stats, mission waypoints, geofences, and flight commands (`/api/command`, `/api/waypoints`).
   - **WebSocket Stream Broadcast**: Low-latency 10 Hz telemetry packet generator pushing MAVLink updates to connected frontend clients (`ws://localhost:5000`).

---

## 🚀 Quick Start & Running

### 1. Frontend Setup
```bash
cd uav-gcs-dashboard
npm install
npm run dev
```

### 2. Backend Server Setup (Optional Full-Stack Mode)
```bash
cd uav-gcs-dashboard/server
npm install
node server.js
```
*(The React frontend automatically connects to the WebSocket backend on `ws://localhost:5000` when running, with automatic client-side fallback if offline).*

---

## 📑 Resume Bullet Points (For CTTPL Application)

> **Full-Stack AeroDefense GCS — UAV Ground Control & Telemetry System**
> * Developed a full-stack tactical Ground Control Station using React, Node.js, WebSockets, HTML5 Canvas, and Leaflet GIS.
> * Built a Node.js Express & WebSocket backend streaming 10 Hz MAVLink telemetry packets (battery health, RTK GPS fixes, RSSI signal) to frontend operators.
> * Implemented a 60 FPS Canvas Primary Flight Display (PFD) calculating real-time pitch ladder, roll angle index, altitude/airspeed ladders, and compass heading.
> * Designed an interactive GIS mission planner supporting custom waypoints, geofence safety perimeters, and JSON mission exports.
