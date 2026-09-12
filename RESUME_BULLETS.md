# 📋 Resume Ready Bullet Points for CTTPL Application

Copy and paste these bullet points into your Resume under **Projects**:

---

### **Project Title:**
**AeroDefense GCS — Tactical UAV Ground Control & Telemetry Station**  
*Tech Stack: React 18, Leaflet GIS, HTML5 Canvas, WebSockets/MAVLink, CSS Glassmorphism, Vite*  
*GitHub Repo: https://github.com/your-username/uav-gcs-dashboard*

---

### **Bullet Points (Pick 3-4 for your CV):**

- **Built Operator Ground Control Console:** Engineered a tactical, operator-facing web application for live UAV telemetry visualization and mission planning using React and Leaflet GIS.
- **Designed 60 FPS Primary Flight Display (PFD):** Developed an HTML5 Canvas-based artificial horizon rendering real-time pitch ladder, roll index, altitude ladder, airspeed tape, and compass heading.
- **Interactive GIS & Waypoint Planner:** Created an interactive flight planner supporting click-to-add waypoints, custom altitude assignments, geofence radius visualizers, and MAVLink-style JSON mission exports.
- **Real-Time Telemetry & Target Tracking HUD:** Built a 50 Hz telemetry ingestion engine for battery health, RSSI link quality, and RTK GPS fixes paired with a FLIR thermal video feed featuring AI target lock boxes.
- **Tactical Alert System:** Implemented a real-time event log with severity filtering (`CRITICAL`, `WARNING`, `INFO`) for automated geofence breach and battery warnings.

---

### **Git Commands to Push to your GitHub Tonight:**

Run these commands in your terminal to publish this project to your GitHub account:

```bash
# 1. Initialize git repository
git init

# 2. Add all files and commit
git add .
git commit -m "Initial commit: AeroDefense Tactical UAV Ground Control Station"

# 3. Create a new public repository on github.com named 'uav-gcs-dashboard'
# Then link your remote and push:
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/uav-gcs-dashboard.git
git branch -M main
git push -u origin main
```
