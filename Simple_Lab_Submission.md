# 📋 SafeRoute AI — MERN Lab Project Submission Document

**Student Name:** Minto James  
**Project Title:** SafeRoute AI — Urban Road Safety, Blackspot Mapping & Neural Risk Telematics  
**Course:** Full Stack Web Development (MERN Lab Submission)  
**Selected Module:** Road Hazard & Accident Blackspot Management (`incidents` collection)  
**Tech Stack:** MongoDB 8.3, Express.js 4.21, React 19, Node.js, Tailwind CSS v4, Axios, Leaflet  
**GitHub Repository:** [https://github.com/mintojames-eng/saferoute-app](https://github.com/mintojames-eng/saferoute-app)  
**Project Folder:** `C:\Users\minto\OneDrive\Desktop\final saferoute ai`  

---

## 1. Project Overview & Architecture

**SafeRoute AI** is an intelligent urban road safety telematics platform built for Greater Bangalore. It maps high-risk accident blackspots, provides real-time community hazards, enables full database CRUD operations, offers a 1-click CSV data export, and features an interactive **AI Copilot Chatbot Assistant** connected to live MongoDB collections.

### Directory Structure (Strict Rubric Client-Server Split)

```text
final saferoute ai/
├── client/                               # React 19 + Vite + Tailwind CSS Frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── AiChatbot.jsx             # 🤖 AI Copilot Floating Chat Widget
│   │   │   ├── AiChatbot.css             # Glassmorphic Styling & Animations
│   │   │   ├── IncidentMap.jsx           # Leaflet Interactive Map
│   │   │   ├── IncidentList.jsx          # Blackspot Card Grid with Edit/Delete
│   │   │   ├── IncidentFormModal.jsx     # Add / Edit Incident Modal
│   │   │   ├── SearchBar.jsx             # Real-time Filter & Search Input
│   │   │   ├── RiskDashboard.jsx         # Bangalore Incident Telematics
│   │   │   └── Toast.jsx                 # Live UI Status Notifications
│   │   ├── App.jsx                       # Master UI Component + CSV Exporter
│   │   ├── main.jsx                      # Vite Entrypoint
│   │   └── index.css                     # Tailwind CSS v4 Theme
│   ├── index.html                        # HTML5 Shell
│   └── package.json                      # React Dependencies
│
├── server/                               # Node.js + Express + Mongoose Backend
│   ├── database/
│   │   └── db.js                         # Mongoose MongoDB Connection (127.0.0.1:27017)
│   ├── models/
│   │   ├── Incident.js                   # Mongoose Incident Schema (CRUD target)
│   │   ├── BangaloreArea.js              # 55+ Bangalore Localities Schema
│   │   └── Alert.js                      # Hazard & Monsoon Alerts Schema
│   ├── routes/
│   │   └── incidentRoutes.js             # Express CRUD API Endpoints
│   ├── server.js                         # Server Entrypoint, CORS, Middleware & AI Chat
│   ├── test_apis.js                      # Automated REST API Verification Script
│   └── package.json                      # Express Dependencies
│
├── start_all.bat                         # 🚀 1-Click Complete System Launcher
├── start_server.bat                      # Standalone Express Server Launcher
├── start_client.bat                      # Standalone React Client Launcher
├── start_mongodb.bat                     # Standalone MongoDB Launcher
├── README.md                             # Documentation & Setup Instructions
└── Simple_Lab_Submission.md              # This Submission Document
```

---

## 2. Database & Schema Details

* **Database Engine:** MongoDB Server v8.3 (Port `27017`)
* **Database Name:** `saferoute`
* **Target Module Collection:** `incidents`

### Mongoose Schema Definition (`server/models/Incident.js`)
```javascript
const incidentSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  name: { type: String, required: true },
  coords: { type: [Number], required: true }, // [latitude, longitude]
  risk: { type: String, enum: ['High', 'Moderate', 'Low'], required: true },
  type: { type: String, required: true },
  road: { type: String, required: true },
  traffic: { type: String, required: true },
  accidents: { type: Number, default: 0 }
}, { timestamps: true });
```

### Sample Document in MongoDB
```json
{
  "_id": "6afa890a4b419f32b603703a",
  "id": 1,
  "name": "Silk Board Junction",
  "coords": [12.9172, 77.6227],
  "risk": "High",
  "type": "Multi-vehicle collision zone",
  "road": "Poor",
  "traffic": "High",
  "accidents": 182
}
```

---

## 3. REST API Endpoints Specification

| Method | Endpoint | Description | Request Body / Query | Status Code |
|---|---|---|---|:---:|
| **GET** | `/status` | MongoDB connection health check | None | `200 OK` |
| **GET** | `/api/items` | Retrieve all blackspot records | Optional: `?risk=High` | `200 OK` |
| **GET** | `/api/items/:id` | Retrieve single blackspot by ID | URL parameter `:id` | `200 OK` |
| **POST** | `/api/items` | Create new blackspot record | JSON Object (name, risk, type, coords) | `201 Created` |
| **PUT** | `/api/items/:id` | Update an existing blackspot record | JSON Object with updated fields | `200 OK` |
| **DELETE** | `/api/items/:id` | Delete blackspot record by ID | URL parameter `:id` | `200 OK` |
| **POST** | `/api/chat` | AI Copilot query endpoint | `{ message: "top blackspots" }` | `200 OK` |

---

## 4. Key Features & Implementation Highlights

### 1. Complete Frontend-Backend CRUD (Step 11)
- **Create:** Click `+ Add Incident` modal to submit new blackspot records with field validation.
- **Read:** Live data streaming using React `useEffect()` and Axios `GET /api/items`.
- **Update:** Click `✏️ Edit` on any blackspot card to modify attributes in MongoDB.
- **Delete:** Click `🗑️ Delete` with instant optimistic UI removal and backend deletion.

### 2. 🤖 SafeRoute AI Copilot Chatbot Assistant
- Floating glassmorphic assistant widget accessible from any page.
- Context-aware intelligence for Greater Bangalore blackspots, flood radar alerts, and Silk Board advisories.
- Directly integrated with MongoDB via `POST /api/chat` to deliver live statistics.
- Animated typing indicators, quick-query chips, and emergency SOS helplines (Traffic Police: 103, Ambulance: 108).

### 3. 📥 1-Click CSV Data Export
- Click `📥 Export CSV` to instantly generate and download `saferoute_bangalore_blackspots_<timestamp>.csv`.
- Exports all coordinates, hazard types, road conditions, risk levels, and accident counts for safety audits.

### 4. 🗺️ Interactive Leaflet Map
- Color-coded risk markers (Red = High Risk, Amber = Moderate, Green = Low Risk).
- Clickable popups with blackspot telematics and GPS coordinates.

---

## 5. How to Run the Project (1-Click or Manual)

### Option A: 1-Click Launcher (Recommended for Presentation)
Double-click **`start_all.bat`** in the `final saferoute ai` folder.  
It automatically starts MongoDB, Express Server, Vite Client, and opens `http://localhost:5173`.

### Option B: Step-by-Step Manual Commands
1. **Start MongoDB:**
   ```powershell
   mongod --dbpath "C:\Users\minto\mongodb_data" --bind_ip 127.0.0.1 --port 27017
   ```
2. **Start Backend Server:**
   ```powershell
   cd server
   npm start
   # Server runs on http://127.0.0.1:5000
   ```
3. **Start Frontend Client:**
   ```powershell
   cd client
   npm run dev
   # App runs on http://localhost:5173
   ```

---

## 6. Automated REST API Verification Output

Run the automated test suite in `server/test_apis.js`:
```powershell
cd server
node test_apis.js
```

**Verification Results:**
```text
==================================================
  SafeRoute AI - REST API Automated Verification
==================================================
✅ [200] GET /status                    -> MongoDB Connected: true
✅ [200] GET /api/items                 -> Total Records: 19
✅ [200] GET /api/items?risk=High       -> Filtered Records: 6 High-Risk
✅ [201] POST /api/items                -> Created Record ID: 999
✅ [200] GET /api/items/999             -> Retrieved Record by ID
✅ [200] PUT /api/items/999             -> Updated Record Successfully
✅ [200] DELETE /api/items/999          -> Deleted Record Successfully
✅ [200] POST /api/chat                 -> AI Copilot Response Generated
==================================================
  All REST Endpoints Passed (100% Success Rate)
==================================================
```

---

## 7. Viva / Evaluation Questions & Quick Answers

**Q1: Why did you choose the MERN stack for this project?**  
*Answer:* MERN (MongoDB, Express, React, Node.js) allows full-stack JavaScript with high performance, non-blocking asynchronous I/O, seamless JSON document handling in MongoDB, and reactive component-based UI rendering in React 19.

**Q2: How does the React frontend communicate with the Express backend?**  
*Answer:* Using Axios HTTP client. In `App.jsx`, `useEffect()` makes asynchronous `axios.get('/api/items')` calls when the component mounts, updating the React `useState` hooks to re-render the blackspot list and Leaflet map markers.

**Q3: How does the AI Copilot Chatbot work?**  
*Answer:* The floating widget in `AiChatbot.jsx` captures user queries or quick chip clicks and sends a `POST /api/chat` request to the Express server. The server queries live MongoDB collections (`incidents`, `bangalore_areas`, `alerts`) to compile real-time hazard data and returns formatted safety intelligence.

**Q4: How did you implement 1-click CSV data export without an external library?**  
*Answer:* Using native JavaScript Blob/URI encoding. In `App.jsx`, `exportToCsv()` maps the in-memory `incidents` array into CSV comma-separated rows, encodes it as `data:text/csv;charset=utf-8`, and triggers a virtual `<a>` element download link.

**Q5: What validation is implemented for adding and updating blackspots?**  
*Answer:* Both client-side HTML5/React validation in `IncidentFormModal.jsx` and server-side Mongoose schema validation in `server.js` ensure required fields (`name`, `risk`, `coords`) are present and valid before saving to MongoDB.
