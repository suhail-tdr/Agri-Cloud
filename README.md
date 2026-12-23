# AgriCloud™ — Smart Farm & Honeypot Threat Intelligence System

AgriCloud is an educational cybersecurity and IoT demonstration that pairs a smart-farm web portal with a multi-layer deception honeypot: a browser-based threat-monitoring suite and a Python TCP/MQTT/HTTP service.

Valid logins open role-specific farmer or infrastructure dashboards, while brute-force attempts, weak default credentials, and SQL-injection payloads trigger a deceptive cluster portal (`fake-page.html`) that records interactions in real time for the SOC dashboards.

---

## Features

- **Public Smart-Farm Portal (`index.html`)**: Animated hero with rice-paddy horizon silhouettes, PWA offline cache (`sw.js` + `manifest.json`), full English/Malayalam/Hindi translations (including popups, legal modals, chart days, and market columns), navbar scrollspy, interactive crop monitor with clickable bar readout, `°C`/`°F` 5-day weather forecast, searchable & sortable commodity price table with rising/falling filters, interactive **Farm ROI & Water Savings Estimator** with Starter/Pro/Enterprise plans & selected-plan highlight, SEO/OG metadata, `prefers-reduced-motion` support, FAQ, and plan-aware trial registration synced to `localStorage`.
- **Role-Based Authentication & Trap Router (`login.html`)**: Animated terraced rice paddy field canvas (with night-mode fireflies synced to `agri_theme`), Show/Hide Access Key toggle, Caps Lock indicator, `KEEP SESSION ACTIVE`, inline key help, collapsible quick demo/trap helper, 3-dot persistent lockout (`hp_blocked_until`), instant SQLi detection, and username or Farm ID login.
- **Authorized Farmer Dashboard (`farm-details.html`)**: Live IoT sensor telemetry, **Online Sync / Offline Cache** pill (`#net-status-pill`), interactive **NDVI Map — Full Farm**, dynamic 5-day weather forecast, soil N-P-K reports + **Fertilizer Dosage & Stock-Gap Calculator** synced to live inventory, irrigation zone scheduler, crop status + **Seasonal Expense & Net Profit Ledger (`agri_crop_ledger`)** with **Season Summary PDF** + **Seasonal Crop Calendar**, **Client-Side Leaf Image Disease Scanner** (photo upload + sample presets with RGB chlorophyll/lesion analysis & 1-click AI follow-up), market ticker, multilingual **AI Farm Advisor** chatbot (with **🎤 Voice Ask** & **🔊 Read Reply** speech synthesis, live sensor/NDVI/inventory telemetry, inline drip/map actions, confidence badges & PDF transcript export), **Workspace JSON Backup & Restore**, RBAC permission checks (`Irrigation Control`, `Export Reports`), and Settings password updates saved to `agri_custom_users`.
- **Multi-Language Support (`js/i18n.js`)**: Shared **English (`en`)**, **Malayalam (`ml` · മലയാളം)**, and **Hindi (`hi` · हिन्दी)** custom glassmorphic language picker (`agri-lang-picker` enhancing `.lang-select`) synced across `index.html`, `login.html`, and `farm-details.html` via `agri_lang`, with `Noto Sans Malayalam` / `Noto Sans Devanagari` fonts, script-safe layout rules (`html[lang="ml"]` / `html[lang="hi"]`), section headings, calculator/scanner/ledger/calendar/voice controls, offline sync indicator, and localized AI Advisor greetings & farm summaries.
- **Interactive NDVI & IP Threat Maps (100% Self-Contained SVG)**:
  - **NDVI Map (`farm-details.html`)**: Organic field parcels with multi-stop NDVI/NDWI/stress/**Δ 14d Change** heatmaps, per-plot oriented crop-row textures, animated irrigation canal, **▶ Play** time-lapse across passes, dynamic weighted KPIs & legend hectare totals, continuous gradient colorbar, all-8-plot interactive grid with delta arrows, compass rose, metric scale bar, live cursor GPS readout, toggleable sensor pins (`ON`/`OFF`), HUD zoom/pan (`−`, `100%`, `+`, `⚠ Stress`, `↺`), `🔍 Focus Plot`, **Save PNG** snapshot export, and `💧 Schedule Drip`.
  - **IP Threat Map (`honeypot_dashboard.html`)**: Detailed world coastlines, attack arcs, animated radar sweep around `AGRI-CLUSTER-07`, `GLOBAL` / `INDIA/ASIA` presets, zoom/pan controls (`−`, `1.0×`, `+`, `↺`), clickable country-origin filter pills, node tooltips, and an **Offline Geo Only** (`hp_offline_geo`) privacy toggle.
- **Server Telemetry & User Access Console (`server-data.html`)**: 12-section operations view covering system metrics, TimescaleDB tables, LoRaWAN nodes, raw sensor data, API logs, data pipeline, security/access control (merged browser + Python honeypot logs), **JSON Workspace State Backup & Restore**, runtime config, and a **Registrations & Add New User / Permissions** manager (`Owner`, `Operator`, `Viewer`, `Admin`, `Root` presets) with 1-click lead approval.
- **Deceptive Honeypot Cluster (`fake-page.html`)**: Realistic decoy `AGRI-CLUSTER-07` admin console featuring fake DB tables, canary API keys watermarked with per-session canary tags (`fp_canary_tag`), access logs, SSH keys, IoT nodes, auto-containment quarantine overlay (`sudo su`, `rm -rf`, or 3+ copied secrets), and an interactive Web Terminal (`↑`/`↓` history, `Tab` autocomplete, decoy `id_rsa`/`pg_dump`/`curl`/`ps aux`) that logs actions locally (`fp_fake_logs`) and relays high-signal decoy events to `honeypot.py`.
- **SOC Connection Dashboard (`honeypot_dashboard.html`) & Activity Monitor (`honeypot_monitoring.html`)**: Real-time `storage`-synced feeds, log search & event/command filtering, **MITRE ATT&CK** technique tagging (`T1190`, `T1110`, `T1078`, `T1087`, `T1595`, `T1595.002`) with clickable filter pills, `PAUSE / RESUME FEED`, clickable `SOURCE IP` map focus, persistent **IP Blocklist & Auto-Block Thresholds (`hp_blocked_ips`, `hp_auto_block`)** with **Firewall Rule Exporter** (`ufw`, `iptables`, `nginx deny`), **Human vs Bot Signals** telemetry widget (`agri_page_telemetry`), **Canary Intelligence** (`/api/stats` hits + **Trace Canary Tag** lookup), **Attacker Session Stories** with risk breakdown, **Web Audio Breach Alerts (`hp_audio_alert`)**, **Kill-Chain Attack Replay (`SIM KILL CHAIN`)**, Threat Level gauge, browser fingerprinting, suspicion scoring (`0–100`), EmailJS alert config, simulated attack/trap generators, and **NDJSON / Syslog CEF / JSON / CSV / PDF** exports.
- **All-in-One Python Honeypot & Web Server (`honeypot.py`)**: Multi-threaded TCP trap on port `8888`, secondary IoT MQTT decoy listener on port `1883`, static web portal server + local-origin CORS JSON API (`/api/logs`, `/api/stats`, `/api/log`, `/api/clear` guarded with `X-Agri-Local: 1`) + fake HTTP canary endpoints (`/robots.txt`, `/backup/db-dump.sql`, `/.env`, `/wp-login.php`, `/phpmyadmin`, `/api/v1/secrets`) on `http://127.0.0.1:8889`, `BASE_DIR`-anchored locked 2 MB log rotation (`honeypot_log.txt.1`), connection concurrency cap (`32`) with socket timeouts, Windows MIME overrides, optional tarpit delay (`HONEYPOT_TARPIT_SEC`), and optional webhook alerts (`HONEYPOT_WEBHOOK_URL`).
- **CSV, Print & Direct PDF Exports (`js/pdf-print.js`)**: Shared offline report engine (`printPdfReport` and `downloadPdfReport`) available across `honeypot_dashboard.html`, `honeypot_monitoring.html`, `farm-details.html`, and `server-data.html` (respecting active table/feed filters), with spreadsheet CSV formula-injection neutralization across all CSV exporters. Note: direct `.pdf` download uses ASCII Helvetica Type1 fonts (`Print PDF` supports full Unicode Malayalam/Hindi scripts).

---

## Project Structure

```text
Agri-Cloud/
├── index.html                 Public AgriCloud landing page, ROI estimator & trial registration
├── login.html                 Login portal with terraced rice field canvas & trap routing
├── farm-details.html          Authorized farmer dashboard, NDVI map, RBAC & profile settings
├── server-data.html           Server telemetry, user/permission provisioning & security console
├── fake-page.html             High-interaction deceptive server trap & interactive terminal
├── honeypot_dashboard.html    SOC threat intelligence dashboard, IP Threat Map & JSON bundle export
├── honeypot_monitoring.html   Live browser visitor activity, command filter & fingerprint monitor
│
├── honeypot.py                TCP (8888) + MQTT (1883) honeypot + HTTP portal & JSON API (8889)
├── test_connection.py         TCP probe + HTTP JSON API + static portal smoke test script
├── verify.js                  Zero-dependency static verifier (JS, CSS, HTML IDs, handlers & i18n)
├── honeypot_log.txt           Persistent TCP/web event log appended by honeypot.py
├── credentials.txt            Reference list of demo accounts, Farm IDs & trap inputs
│
├── css/
│   ├── style.css              Shared design tokens, typography & base components
│   ├── index.css              Landing page, ROI calculator, plans & rice horizon styles
│   ├── login.css              Login card, lockout dots, quick demo panel & dark/night theme styles
│   ├── farm-details.css       Farmer dashboard, NDVI map & dark-mode toolbar styles
│   ├── server-data.css        Server operations, raw table & permission badge styles
│   ├── fake-page.css          Decoy cluster console & web terminal styles
│   ├── dashboard.css          SOC dashboard, log filters & IP Threat Map styles
│   └── monitoring.css         Visitor activity monitor, command badges & responsive drawer styles
│
├── js/
│   ├── main.js                Landing page crop monitor, weather °C/°F toggle, market filter & ROI math
│   ├── i18n.js                Shared English / Malayalam / Hindi translation switcher (`agri_lang`)
│   ├── honeypot.js            Client-side telemetry tracker posting to local port 8889 & localStorage
│   ├── icons.js               Lucide SVG icon mapper
│   ├── pdf-print.js           Print-dialog PDF & standalone downloadable PDF generator
│   ├── leaf-samples.js        Offline 640×360 macro leaf sample data URIs for the disease scanner
│   └── pwa.js                 Service Worker registration for offline PWA shell caching
│
├── sw.js                      Service Worker caching app shell HTML/CSS/JS/SVG for offline reloads
├── manifest.json              PWA web app manifest for mobile/desktop installation
├── icon.svg                   AgriCloud vector app & favicon icon
├── docs/                      Supporting architecture & design documents (HLD / LLD PDFs)
├── README.md                  Project documentation (this file)
└── README.old.md              Archived initial README
```

---

## Running the Project

### Option A — Single-Command Startup (Recommended)

Run the Python honeypot directly from the project root; it serves the web portal, JSON API, and TCP/MQTT trap listeners together:

```bash
python honeypot.py
```

- **Web Portal**: `http://127.0.0.1:8889/index.html` (also `/login.html`, `/honeypot_dashboard.html`, `/honeypot_monitoring.html`, `/server-data.html`)
- **JSON Feed API**: `http://127.0.0.1:8889/api/logs`, `GET /api/stats` (plus `POST /api/log` and `POST /api/clear`)
- **TCP Trap Listener**: `0.0.0.0:8888` — sends a fake `AGRITECH SMART FARM MANAGEMENT SYSTEM v2.1` banner and appends attempts to `honeypot_log.txt`
- **Secondary IoT MQTT Trap**: `0.0.0.0:1883` — sends a fake `LoRaWAN/MQTT Broker v5.0` auth denial banner if port `1883` is free

### Option B — Standalone Static Web Server (Frontend Only)

If running the HTML/JS pages without `honeypot.py`:

```bash
python -m http.server 4173
```

Open `http://127.0.0.1:4173/index.html` or `http://127.0.0.1:4173/login.html`.

### Verify TCP Probe & Local API

While `honeypot.py` is running, open a second terminal and run:

```bash
python test_connection.py
```

This tests the TCP banner on port `8888`, `POST /api/log` + `GET /api/logs` + `GET /api/stats`, canary lures (`/.env`, `/robots.txt`), and static portal HTTP `200` on `http://127.0.0.1:8889/index.html`.

To run offline static checks across all HTML, JS, CSS, JSON, and `en`/`ml`/`hi` translation keys without Python:

```bash
node verify.js
```

---

## Demo Credentials & Trap Inputs

All demo credentials are defined in `login.html` and listed in `credentials.txt`. Users can sign in with either the **Username** or its paired **Farm ID**, or use the collapsible **Quick Demo Accounts & Trap Tests** drawer on `login.html`.

### Authorized Demo Accounts

| Role / Destination | Username | Farm ID | Password | Opens |
|---|---|---|---|---|
| **SOC Dashboard Admin** | `admin@dashboard` | `AC-DASH-01` | `dashboard@admin` | `honeypot_dashboard.html` |
| **SOC Quick Admin** | `dashboard` | `AC-SOC-02` | `dashboard` | `honeypot_dashboard.html` |
| **Server Ops Admin** | `agri@admin` | `AC-ADMIN-01` | `AgriAdmin@` | `server-data.html` |
| **Server Quick Admin** | `admin` | `AC-ADMIN-02` | `admin@` | `server-data.html` |
| **Monitor Admin** | `admin@monitor` | `AC-MON-01` | `Monitor@admin` | `honeypot_monitoring.html` |
| **Farmer (Rajan Pillai)** | `farmer.rajan` | `AC-KL-2847` | `Rajan@2024` | `farm-details.html` |
| **Farmer (Krishna Nair)** | `krishna.farm` | `AC-KL-1134` | `Paddy#Field9` | `farm-details.html` |
| **Farmer (Meera Nair)** | `meera.grower` | `AC-KL-3204` | `SoilSeed$7` | `farm-details.html` |
| **Farmer (Thomas Varghese)** | `thomas.agri` | `AC-KL-0441` | `Keral@Farm3` | `farm-details.html` |
| **Farmer (Lakshmi Devi)** | `lakshmi.farmer` | `AC-KL-2210` | `GreenLeaf#5` | `farm-details.html` |

Admins can create or edit custom accounts and assign granular permissions (`View Dashboard`, `Irrigation Control`, `Raw Sensors`, `Export Reports`, `Manage Users`, `Security Logs`) inside `server-data.html` under **Registrations**. Trial leads submitted on `index.html` can also be approved with one click into the provisioning form.

### Trap Triggers (Redirect to `fake-page.html`)

- **Weak / Default Trap Credentials**: e.g., `admin / admin`, `admin / 123456`, `admin / password`, `admin123 / admin123`, `root / root`, `root / admin`
- **SQL Injection Payloads**: e.g., `' OR '1'='1`, `' OR 1=1`, `' --`, `'; DROP TABLE users; --`, `UNION SELECT`
- **Brute-Force Lockout**: 3 consecutive invalid login attempts fill the lockout dots, persist `hp_blocked_until`, display the quarantine overlay, and redirect to `fake-page.html`

---

## Dashboard Workflows

### `honeypot_dashboard.html` — SOC Threat Intelligence
- Tracks total visits, login attempts, denied/quarantined sessions (including `BOT_TRAP_HIT`), unique IPs, and live decoy trap counts (`fp_fake_logs`) with a **Latest Decoy Harvest** preview card.
- Includes an **Attack Activity Timeline** sparkline (12 sequential buckets stacking denied/SQLi/bot, attempts/traps, and visits) and a **Top Targeted Credentials & Payloads** ranking card.
- Filters connection logs by search query (`/` shortcut, `Esc` reset), MITRE ATT&CK technique pill (`T1190`, `T1110`, `T1078`, `T1087`, `T1595`), or event type (`ALL`, `DENIED`, `SQLi`, `ATTEMPT`, `VISIT`) with **Show +50 / Show All** pagination; clicking any row's `SOURCE IP` focuses that attacker on the **IP Threat Map** and opens a **Selected IP Action Bar** (`Filter Table`, `Copy IP`, `Block/Unblock`, `Clear`).
- Includes **BLOCK / UNBLOCK** per IP (`hp_blocked_ips`), an **AUTO-BLOCK** threshold toggle (`hp_auto_block`, auto-blocking SQLi or 3+ denials/traps), red dashed rings on blocked map nodes, and a **FIREWALL RULES** drawer showing hit counts per blocked IP with `UFW`, `IPTABLES`, `NGINX`, **Export JSON**, and **Unblock All** controls.
- Includes an **Offline Geo** toggle (`GEO: AUTO` / `GEO: OFFLINE`) for air-gapped demos without external `ipwho.is` lookups.
- Supports **EXPORT CSV**, **EXPORT JSON** (full forensic incident bundle), **PRINT PDF** / **DOWNLOAD PDF** (including `MITRE` column & `BOT_TRAP_HIT`), **SIM ATTACK**, **SIM KILL CHAIN**, **ALERT: ON/OFF** (Web Audio breach tones), **HUMAN vs BOT SIGNALS**, and **CLEAR**, plus instant cross-tab `storage` sync.

### `honeypot_monitoring.html` — Visitor Activity Monitor
- Displays browser fingerprint details, split mini-counters (`Events`, `Copies`, `Reveals`, `Commands`, `Clicks`, `Sections`), risk-sorted clickable **Attacker Session Stories** (filtering the feed to that `canaryTag`/`user`), dedicated **`REVEAL`** (+12 risk) and **`EXFIL`** (+18 risk) badges for secret reveals/downloads/dumps, expandable feed rows showing full payloads (`copied`, `command`, `selected`, `canaryTag`, `trigger`, `timeOnPage`, `scrollY`, `touch`, `dpr`), deduplicated button clicks, interactive terminal commands (`COMMAND` badge), and suspicion score (`0–100`).
- Supports **PAUSE / RESUME FEED** (`Space` shortcut), text search (`/` shortcut, `Esc` reset/close), event filter tabs (`ALL`, `HIGH RISK`, `COMMANDS`, `COPIES`, `REVEALS`, `SECTIONS`, `CLICKS`, `SCROLL`), **Show +150 / Show All** pagination, **ALERT: ON/OFF** Web Audio alerts (`hp_mon_audio`), a `file://` cross-origin sync warning banner, **SIM TRAP**, optional EmailJS alerts (with offline SDK guard), and filtered **NDJSON / CEF / CSV / Print PDF / Download PDF** exports.

### `farm-details.html` — Farmer Operations, NDVI Map & AI Advisor
- **NDVI Map — Full Farm**: Switch between **NDVI Health**, **NDWI Moisture**, and **Stress Alerts** across Today / `-7 Days` / `-14 Days` satellite passes; toggle live **Sensors** (`ON`/`OFF`); zoom/pan or click **`⚠ Stress`** / **`🔍 Focus Plot`**; and trigger **`💧 Schedule Drip`** for stressed plots.
- **Client-Side Leaf Image Disease Scanner & Recovery History (`#sec-pest`)**: Upload/drag-and-drop a leaf photo or pick photorealistic 640×360 offline macro presets (`Banana Sigatoka`, `Rice Brown Spot`, `Healthy Leaf` from `js/leaf-samples.js` with live thumbnail chips) to run RGB chlorophyll/chlorosis/lesion analysis with a **Lesion Heatmap** overlay toggle, animated scan sweep, stacked ratio meter bar, saved **Before/After Compare** history (`agri_leaf_scans`), activity log recording, and 1-click **"Ask AI Treatment"** prompt.
- **Daily Farm Operations & Planning Suite (`farm-details.html`)**:
  - **Daily Farm Task & Reminder Checklist (`#sec-overview`, `agri_farm_tasks`)** with Plot, Priority, Due Date, Complete/Delete, filters, and printable PDF checklist.
  - **Printable Worker Work-Order Sheet (`#sec-crops`)** generating Unicode-safe `Print PDF` job cards (Plot, worker, task, dosage, PPE note).
  - **Water & Pump Energy Cost Estimator (`#sec-irrigation`)** calculating daily litres, electricity/diesel/solar cost, monthly bill, and water saved vs flood irrigation.
  - **Post-Harvest Yield & Sale Tracker (`#sec-inventory`, `agri_harvest_lots`)** tracking storage state (`Dry`/`Watch`/`Damp`), value, and sold revenue.
  - **Harvest Readiness & Best-Mandi Profit Planner (`#sec-market`)** comparing local Kerala mandis with round-trip transport cost deducted and rain-window guidance.
  - **Smart Spray & Field-Work Advisory (`#sec-weather`)** with interactive wind/rain/humidity/temp sliders outputting live **Spray**, **Fertilizer**, and **Irrigation** traffic-light recommendations.
  - **Government Schemes & Crop Insurance Helper (`#sec-settings`, `agri_scheme_notes`)** with eligibility/document checklists and offline claim/reference tracking for PM-KISAN, PMFBY, Soil Health Card, KCC, and PM-KUSUM.
- **Fertilizer Dosage & Stock-Gap Calculator (`#sec-soil`)**: Computes plot Urea, MOP Potash, and NPK requirements by crop & area (`ha`) against live **Inventory** quantities (`#inv-tbody`) to highlight exact order shortfalls.
- **Seasonal Expense & Net Profit Ledger & Crop Calendar (`#sec-crops`)**: Persists input expenses in `agri_crop_ledger`, updates projected seasonal net margin dynamically, generates a **Season Summary PDF**, and renders a 12-month **Seasonal Crop Calendar**.
- **AI Farm Advisor (`#sec-ai`)**: Answers field, NDVI/NDWI, live inventory, irrigation, pest, weather, and mandi questions using real-time DOM telemetry (`SAT_FIELDS`, `#inv-tbody`), renders localized greetings & farm summaries (`en`/`ml`/`hi`), supports **🎤 Voice Ask** & **🔊 Read Reply**, maintains follow-up field context, displays confidence badges and 1-click inline action buttons (`Trigger Drip`, `Open on NDVI Map`), persists history in `agri_ai_history`, and exports transcripts as PDF.
- **Settings & Offline PWA (`#sec-settings`)**: Live `navigator.onLine` **Online Sync / Offline Cache** pill (`#net-status-pill`), offline PWA caching (`sw.js`), JSON **Workspace Backup & Restore** (including ledger, tasks, harvest lots, scheme notes, AI history, theme & language), **Government Schemes & Crop Insurance Helper**, assigned role permissions (`Irrigation Control`, `Export Reports`), dynamic season calculation (`Kharif`, `Rabi`, `Zaid`), dark mode (`agri_theme`), language (`agri_lang`), and user password updates in `agri_custom_users`.

### `server-data.html` — Server Telemetry & User Provisioning
- Inspects mock infrastructure services, PostgreSQL/TimescaleDB stats, LoRaWAN sensor nodes, raw telemetry tables, API/system logs, backups (with **Export / Restore State JSON**), and server configuration.
- Merges browser honeypot events with live `honeypot.py` TCP/web probe logs under **Access Control** (showing live `hp_blocked_ips` count and `/api/stats` canary hits) with Print/Download PDF reports.
- Provides an **Add New User & Permissions** builder (with `data-*` delegated click handlers), 1-click approval from `index.html` trial registrations (displaying **Plan** in table, CSV, and PDF), and resilient ISO + locale timestamp parsing.

---

## Browser Storage (`localStorage` & `sessionStorage`)

Client-side state and logs remain local to the browser (`honeypot_logs`, `hp_blocked_ips`, `hp_auto_block`, `hp_audio_alert`, `hp_mon_audio`, `fp_fake_logs`, `fp_canary_tag`, `agri_page_telemetry`, `hp_denied`, `hp_blocked_until`, `hp_offline_geo`, `agri_registrations`, `agri_custom_users`, `agri_remember_user`, `agri_session`, `agri_ai_history`, `agri_crop_ledger`, `agri_farm_tasks`, `agri_harvest_lots`, `agri_scheme_notes`, `agri_leaf_scans`, `agri_lang`, and `agri_theme`). Clear site data in your browser or use the dashboard **CLEAR** controls to reset demo state.

---

## Requirements & Technologies

- **Python 3** (standard library only: `socket`, `threading`, `datetime`, `json`, `re`, `os`, `mimetypes`, `urllib`, `http.server` — no `pip install` needed)
- **Modern web browser** (Chrome, Edge, or Firefox)
- **Ports**: `8888` (TCP honeypot listener), `8889` (web portal + local dashboard JSON API), `1883` (optional IoT MQTT trap), and `4173` (optional standalone static server)
- **Frontend**: HTML5, CSS3, Vanilla JavaScript, inline SVG vector maps, Canvas animations & charts, Lucide SVG icons, and `js/pdf-print.js`

---

## Security & Legal Notice

This project is intended strictly for **local educational demonstrations and authorized testing**. Do not expose the honeypot listeners or login trap on public networks, and do not collect real user credentials or monitor users without explicit authorization.
