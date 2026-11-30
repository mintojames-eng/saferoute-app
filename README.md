# 🛡️ SafeRoute AI - Full-Stack Urban Road Safety & Neural Telematics Platform

A complete MERN stack urban road safety platform powered by **React 19**, **Node.js & Express**, and **MongoDB 8.3**. SafeRoute AI provides real-time collision prediction, city-wide Bangalore accident blackspot mapping, dynamic CRUD telematics, an interactive AI Copilot Chatbot Assistant, and 1-click CSV data reporting.

---

## 📁 Project Architecture (Rubric Compliant)

```
final saferoute ai/
├── client/                               # React 19 + Vite + Tailwind CSS Frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── AiChatbot.jsx             # 🤖 SafeRoute AI Copilot Floating Assistant
│   │   │   ├── AiChatbot.css             # Glassmorphic Chatbot UI & Animations
│   │   │   ├── IncidentMap.jsx           # Leaflet Interactive Blackspot Map
│   │   │   ├── IncidentList.jsx          # Blackspot Card Grid with CRUD Controls
│   │   │   ├── IncidentFormModal.jsx     # Add / Edit Blackspot Modal
│   │   │   ├── SearchBar.jsx             # Real-time Filter & Search Bar
│   │   │   ├── RiskDashboard.jsx         # Telematics Metrics & Bangalore Statistics
│   │   │   ├── SafetyAlerts.jsx          # Monsoon, Pothole & Traffic Advisories
│   │   │   └── Toast.jsx                 # Live Status Notifications
│   │   ├── App.jsx                       # Master Orchestrator + 1-Click CSV Export
│   │   ├── main.jsx                      # React Root
│   │   └── index.css                     # Tailwind CSS v4 Theme
│   ├── index.html                        # HTML5 Entry Point
│   ├── package.json                      # React Dependencies
│   └── vite.config.js                    # Vite Build Configuration
│
├── server/                               # Node.js + Express + Mongoose Backend
│   ├── database/
│   │   └── db.js                         # Mongoose MongoDB Connection (127.0.0.1:27017)
│   ├── models/
│   │   ├── Incident.js                   # Mongoose Schema for Blackspots (CRUD)
│   │   ├── BangaloreArea.js              # Mongoose Schema for Localities
│   │   └── Alert.js                      # Mongoose Schema for Road Hazards
│   ├── routes/
│   │   └── incidentRoutes.js             # Express CRUD API Endpoints
│   ├── server.js                         # Express App, Middleware & AI Chat (/api/chat)
│   ├── test_apis.js                      # Automated REST API Verification Script
│   └── package.json                      # Express Dependencies
│
├── start_all.bat                         # 🚀 1-Click Full-Stack Launcher (Mongo + Server + Client)
├── start_server.bat                      # Starts Node.js Express Server (Port 5000)
├── start_client.bat                      # Starts React Vite Client (Port 5173)
├── start_mongodb.bat                     # Starts MongoDB Server (Port 27017)
├── Simple_Lab_Submission.md              # University Lab Submission Summary & Viva Prep
├── SafeRoute_Lab_Submission_Document.md  # Comprehensive Lab Steps 1-15 Documentation
└── README.md                             # Project Documentation
```

---

## 🚀 1-Click Quick Start (Windows)

Simply double-click **`start_all.bat`** in the root directory!

It will automatically:
1. Verify / start MongoDB on `127.0.0.1:27017`.
2. Launch the Express Backend API on `http://127.0.0.1:5000`.
3. Launch the React Vite Frontend on `http://localhost:5173`.
4. Open `http://localhost:5173` directly in your default browser.

---

## ⚡ Manual Start Commands

### 1. MongoDB Database
```powershell
mongod --dbpath "C:\Users\minto\mongodb_data" --bind_ip 127.0.0.1 --port 27017
```

### 2. Node.js Express Backend
```powershell
cd server
npm start
```
*API Base URL:* `http://127.0.0.1:5000`  
*CRUD Endpoints:* `http://127.0.0.1:5000/api/items`  
*AI Chat Endpoint:* `POST http://127.0.0.1:5000/api/chat`

### 3. React Vite Frontend
```powershell
cd client
npm run dev
```
*Web App URL:* `http://localhost:5173`

---

## ✨ Key Features

1. **Full CRUD Operations (Step 11):**
   - **Create:** Click `+ Add Incident` to report a new road blackspot with GPS coordinates, risk tier, and hazard type.
   - **Read:** Live data streaming from MongoDB via Axios `useEffect()`.
   - **Update:** Click `✏️ Edit` on any blackspot card to modify risk details in real time.
   - **Delete:** Click `🗑️ Delete` with instant UI toast feedback and MongoDB removal.
2. **🤖 SafeRoute AI Copilot Chatbot Assistant:**
   - Floating glassmorphic assistant with animated typing indicator.
   - Instant quick-action chips for Blackspots, Bangalore Flood Radar, Silk Board Advisories, and Emergency SOS.
   - Queries live MongoDB collections (`incidents`, `bangalore_areas`, `alerts`) via `POST /api/chat`.
3. **📥 1-Click CSV Data Export:**
   - Export full Bangalore accident blackspot telematics to a clean CSV report at any time.
4. **Interactive Leaflet Blackspot Map:**
   - Color-coded risk markers (Red for Critical, Amber for Moderate, Green for Low) with interactive popups.

---

## 🧪 Automated API Testing

To verify all REST endpoints via command line:
```powershell
cd server
node test_apis.js
```

---

## 👨‍💻 Author & Repository

- **GitHub Repository:** [https://github.com/mintojames-eng/saferoute-app](https://github.com/mintojames-eng/saferoute-app)
- **Course:** Full Stack Web Development / MERN Stack Lab
- **Project:** SafeRoute AI - Urban Road Safety & Blackspot Mapping
