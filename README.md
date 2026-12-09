# AgriCloud™ — Smart Farm & Honeypot Threat Intelligence System

AgriCloud is an educational cybersecurity and IoT demonstration that pairs a smart-farm web portal with a multi-layer deception honeypot: a browser-based threat-monitoring suite and a Python TCP/HTTP listener.

Valid logins open role-specific farmer or infrastructure dashboards, while brute-force attempts, weak default credentials, and SQL-injection payloads trigger a deceptive cluster portal (`fake-page.html`) that records interactions in real time for the SOC dashboards.

---

## Features

- **Public Smart-Farm Portal (`index.html`)**: Platform overview, live demo metrics, pricing, and farmer registration form synced to `localStorage`.
- **Role-Based Authentication & Trap Router (`login.html`)**: Supports username or Farm ID login, custom provisioned accounts, instant SQL-injection detection, honeypot test credentials, and 3-attempt lockout quarantine.
- **Authorized Farmer Dashboard (`farm-details.html`)**: Live IoT sensor telemetry, interactive **NDVI Map — Full Farm**, dynamic 5-day weather forecast based on the current date, soil N-P-K reports, irrigation zone scheduler, crop & disease scanner, market ticker, and AI assistant.
- **Interactive NDVI & IP Threat Maps (100% Self-Contained SVG)**:
  - **NDVI Map (`farm-details.html`)**: Organic field parcels with multi-stop NDVI/NDWI/stress heatmaps, crop-row textures, animated irrigation canal, toggleable live sensor pins (`ON`/`OFF`), HUD zoom/pan (`−`, `100%`, `+`, `⚠ Stress`, `↺`), `🔍 Focus Plot`, and `💧 Schedule Drip`.
  - **IP Threat Map (`honeypot_dashboard.html`)**: Detailed world coastlines, attack arcs, animated radar sweep around `AGRI-CLUSTER-07`, `GLOBAL` / `INDIA/ASIA` region presets, zoom/pan controls (`−`, `1.0×`, `+`, `↺`), clickable country-origin filter pills, and node tooltips.
- **Server Telemetry & User Access Console (`server-data.html`)**: 12-section operations view covering system metrics, TimescaleDB tables, LoRaWAN nodes, raw sensor data, API logs, data pipeline, security/access control (merged browser + Python honeypot logs), backups, runtime config, and a **Registrations & Add New User / Permissions** manager (`Owner`, `Operator`, `Viewer`, `Admin`, `Root` presets).
- **Deceptive Honeypot Cluster (`fake-page.html`)**: Realistic decoy `AGRI-CLUSTER-07` admin console featuring fake DB tables, canary API keys, access logs, SSH keys, IoT nodes, and an interactive Web Terminal that logs every copied credential, click, and terminal command.
- **SOC Connection Dashboard (`honeypot_dashboard.html`) & Activity Monitor (`honeypot_monitoring.html`)**: Threat level gauge, live connection table, browser fingerprinting, risk scoring, EmailJS alert settings, attack simulation, and combined browser + Python TCP log correlation.
- **Python TCP Honeypot & Local JSON API (`honeypot.py`)**: Multi-threaded TCP listener on port `8888` that writes probe logs to `honeypot_log.txt` and exposes them via a local HTTP JSON endpoint (`http://127.0.0.1:8889/api/logs`).
- **CSV, Print & Direct PDF Exports (`js/pdf-print.js`)**: Shared offline report engine (`printPdfReport` and `downloadPdfReport`) available across `honeypot_dashboard.html`, `honeypot_monitoring.html`, `farm-details.html`, and `server-data.html`.

---

## Project Structure

```text
Agri-Cloud/
├── index.html                 Public AgriCloud landing page & trial registration
├── login.html                 Login portal with SQLi/brute-force trap detection
├── farm-details.html          Authorized farmer dashboard & interactive NDVI map
├── server-data.html           Server telemetry, user/permission provisioning & security console
├── fake-page.html             High-interaction deceptive server trap & decoy terminal
├── honeypot_dashboard.html    SOC threat intelligence dashboard & IP Threat Map
├── honeypot_monitoring.html   Live browser visitor activity & fingerprint monitor
│
├── honeypot.py                Python TCP honeypot (port 8888) + JSON feed API (port 8889)
├── test_connection.py         Harmless TCP client script for testing port 8888
├── honeypot_log.txt           Persistent TCP connection log appended by honeypot.py
├── credentials.txt            Reference list of demo accounts, Farm IDs & trap inputs
│
├── css/
│   ├── style.css              Shared design tokens, typography & base components
│   ├── index.css              Landing page styles
│   ├── login.css              Authentication portal & quarantine overlay styles
│   ├── farm-details.css       Farmer dashboard, NDVI map & dark-mode toolbar styles
│   ├── server-data.css        Server operations, raw table & permission badge styles
│   ├── fake-page.css          Decoy cluster console & web terminal styles
│   ├── dashboard.css          SOC dashboard & IP Threat Map cyber-terminal theme
│   └── monitoring.css         Visitor activity monitor styles
│
├── js/
│   ├── main.js                Landing page interactions & demo registration storage
│   ├── honeypot.js            Client-side event logger backed by localStorage
│   ├── icons.js               Lucide SVG icon mapper
│   └── pdf-print.js           Print-dialog PDF & standalone downloadable PDF generator
│
├── docs/                      Supporting architecture & design documents (HLD / LLD PDFs)
├── README.md                  Project documentation (this file)
└── README.old.md              Archived initial README
```

---

## Running the Project

### 1. Start a local static web server

Serving the folder over HTTP avoids browser `localStorage` and fetch restrictions that can occur when opening `file://` URLs directly:

```bash
python -m http.server 4173
```

Open in your browser:
- `http://127.0.0.1:4173/index.html` — Landing page
- `http://127.0.0.1:4173/login.html` — Login portal
- `http://127.0.0.1:4173/honeypot_dashboard.html` — SOC Threat Dashboard
- `http://127.0.0.1:4173/honeypot_monitoring.html` — Visitor Activity Monitor
- `http://127.0.0.1:4173/server-data.html` — Server Data & User Provisioning Console

### 2. Start the Python TCP Honeypot & JSON Feed

In a separate terminal from the project root:

```bash
python honeypot.py
```

- **TCP Trap Listener**: `0.0.0.0:8888` — sends a fake `AGRITECH SMART FARM MANAGEMENT SYSTEM v2.1` banner and appends each attempt to `honeypot_log.txt`.
- **Dashboard JSON Feed**: `http://127.0.0.1:8889/api/logs` — serves recent TCP probe events in memory (preloaded from `honeypot_log.txt`) so `honeypot_dashboard.html` and `server-data.html` display live network probes alongside browser logs.

### 3. Test the TCP Listener

While `honeypot.py` is running:

```bash
python test_connection.py
```

This connects locally to `127.0.0.1:8888`, prints the deceptive banner response, and adds a `CONNECTION ATTEMPT` entry to `honeypot_log.txt` and `/api/logs`.

---

## Demo Credentials & Trap Inputs

All demo credentials are defined in `login.html` and listed in `credentials.txt`. Users can log in with either the **Username** or its paired **Farm ID**.

### Authorized Demo Accounts

| Role / Destination | Username | Farm ID | Password | Opens |
|---|---|---|---|---|
| **SOC Dashboard Admin** | `admin@dashboard` | `AC-DASH-01` | `dashboard@admin` | `honeypot_dashboard.html` |
| **SOC Quick Admin** | `dashboard` | `AC-DASH-01` | `dashboard` | `honeypot_dashboard.html` |
| **Server Ops Admin** | `agri@admin` | `AC-ADMIN-01` | `AgriAdmin@` | `server-data.html` |
| **Server Quick Admin** | `admin` | `AC-DASH-01` | `admin@` | `server-data.html` |
| **Monitor Admin** | `admin@monitor` | `AC-MON-01` | `Monitor@admin` | `honeypot_monitoring.html` |
| **Farmer (Rajan Pillai)** | `farmer.rajan` | `AC-KL-2847` | `Rajan@2024` | `farm-details.html` |
| **Farmer (Krishna Nair)** | `krishna.farm` | `AC-KL-1134` | `Paddy#Field9` | `farm-details.html` |
| **Farmer (Meera Menon)** | `meera.grower` | `AC-KL-3204` | `SoilSeed$7` | `farm-details.html` |
| **Farmer (Thomas Varghese)** | `thomas.agri` | `AC-KL-0441` | `Keral@Farm3` | `farm-details.html` |
| **Farmer (Lakshmi Devi)** | `lakshmi.farmer` | `AC-KL-2210` | `GreenLeaf#5` | `farm-details.html` |

You can also create new demo users and assign granular permissions (`View Farm Data`, `Export CSV/PDF`, `Control Irrigation`, `Manage Users`, `View Security Logs`, etc.) inside `server-data.html` under **Registrations**. Newly created users are saved to `localStorage` and can sign in through `login.html`.

### Trap Triggers (Redirect to `fake-page.html`)

- **Weak / Default Trap Credentials**: e.g., `admin / admin`, `admin / 123456`, `admin / password`, `admin123 / admin123`, `root / root`, `root / admin`
- **SQL Injection Payloads**: e.g., `' OR '1'='1`, `' OR 1=1`, `' --`, `'; DROP TABLE users; --`, `UNION SELECT`
- **Brute-Force Lockout**: 3 consecutive invalid login attempts trigger the quarantine overlay and redirect to `fake-page.html`

---

## Dashboard Workflows

### `honeypot_dashboard.html` — SOC Threat Intelligence
- Tracks total visits, login attempts, denied/quarantined sessions, and unique IPs.
- Renders a conic **Threat Level Gauge** (`MONITORING` → `LOW` → `ELEVATED` → `HIGH` → `CRITICAL`).
- Visualizes source IPs on the interactive **IP Threat Map** with animated attack trajectories, zoom/pan, `INDIA/ASIA` focus preset, and country-origin filter pills.
- Includes **EXPORT CSV**, **PRINT PDF**, **DOWNLOAD PDF**, **SIM ATTACK**, and **CLEAR** controls, plus direct links to `honeypot_monitoring.html` and `fake-page.html`.

### `honeypot_monitoring.html` — Visitor Activity Monitor
- Displays browser fingerprint details, visited decoy sections, text-copy harvesting events, button clicks, and suspicion score (`0–100`).
- Supports optional EmailJS alert configuration, CSV export, Print PDF, and Download PDF.
- Open `fake-page.html` in another tab (or use the interactive terminal inside it) to generate live telemetry events.

### `farm-details.html` — Farmer Operations & NDVI Map
- **NDVI Map — Full Farm**: Switch between **NDVI Health**, **NDWI Moisture**, and **Stress Alerts** across Today / `-7 Days` / `-14 Days` satellite passes; toggle live **Sensors** (`ON`/`OFF`); zoom/pan or click **`⚠ Stress`** / **`🔍 Focus Plot`**; and trigger **`💧 Schedule Drip`** directly for stressed plots.
- Includes dark mode support, dynamic 5-day weather strip with heavy-rain alerts, sensor charts, soil reports, crop health, market prices, and PDF report download.

### `server-data.html` — Server Telemetry & User Provisioning
- Inspects mock infrastructure services, PostgreSQL/TimescaleDB stats, LoRaWAN sensor nodes, raw telemetry tables, API/system logs, backups, and server configuration.
- Merges browser honeypot events with live `honeypot.py` TCP probe logs under **Access Control** with Print/Download PDF reports.
- Provides an **Add New User & Permissions** builder and provisioned user directory under **Registrations** with CSV and PDF export.

---

## Browser Storage (`localStorage`)

Client-side state and logs are stored locally in the browser (`honeypot_logs`, `hp_denied`, `agri_registrations`, `agri_custom_users`, server config preferences, and theme settings). Clear site data in your browser or use the dashboard **CLEAR** controls to reset demo state.

---

## Requirements & Technologies

- **Python 3** (standard library only: `socket`, `threading`, `datetime`, `json`, `re`, `os`, `http.server` — no `pip install` needed)
- **Modern web browser** (Chrome, Edge, or Firefox)
- **Ports**: `8888` (TCP honeypot listener), `8889` (local dashboard JSON feed), and `4173` (optional static HTTP server)
- **Frontend**: HTML5, CSS3, Vanilla JavaScript, inline SVG vector maps, Canvas charts, Lucide SVG icons, and `js/pdf-print.js`

---

## Security & Legal Notice

This project is intended strictly for **local educational demonstrations and authorized testing**. Do not expose the honeypot listener or login trap on public networks, and do not collect real user credentials or monitor users without explicit authorization.
