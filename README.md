# AbujaDirect: Civic-Tech Platform for Gwarinpa, Abuja

AbujaDirect is a civic-tech platform that helps residents of **Gwarinpa, Abuja** report community issues, access government service information, and track the progress of reported problems. The goal is to improve transparency, accountability, and communication between citizens and government agencies.

---

## 📖 Executive Summary

AbujaDirect enables residents to:

- Report infrastructure issues (roads, waste, water, drainage, etc.)
- Find government offices and service requirements
- Track report status
- View community issues on an interactive map
- Promote accountability through a public dashboard

---

## 🎯 Problem

Residents in Gwarinpa often face:

- Poor road and waste management
- Limited information about government services
- Slow or unresponsive complaint channels
- No visibility into the progress of reported issues

These challenges reduce trust in public services and negatively affect daily life.

---

## 💡 Solution

**Platform:** AbujaDirect

**Mission:** Empower Abuja residents to report, track, and monitor public service delivery.

**Target Users**

- Residents
- Business owners
- AMAC/FCTA officials

**Key Benefits**

- Easy issue reporting
- Government service directory
- Real-time report tracking
- Community transparency

---

# ✨ Features

- 📍 Issue reporting with location and category
- 🗺️ Interactive map using Leaflet
- 🏢 Government service directory
- 📊 Status tracking (Submitted → Under Review → In Progress → Resolved)
- 👍 Community upvoting
- 📈 Public transparency dashboard

---

# 👤 User Flow

1. Submit a report with location and description.
2. Report appears publicly as **Submitted**.
3. Status updates automatically for the demo.
4. User receives notification when resolved.

---

# 🏗 Tech Stack

| Technology | Purpose |
|------------|----------|
| React 18 + Vite | Frontend |
| TypeScript | Type Safety |
| Tailwind CSS | Styling |
| shadcn/ui | UI Components |
| React Leaflet | Interactive Maps |
| Lucide React | Icons |
| localStorage | Data Persistence |

> **Note:** This project uses `localStorage` instead of a backend database for demo purposes.

---

# 🗂 Data Model

### Reports

- id
- category
- description
- latitude
- longitude
- status
- upvotes
- createdAt

### Agencies

- id
- name
- description
- contact
- requirements

---

# 🎨 UI/UX

- Mobile-first design
- Responsive layout
- English & Nigerian Pidgin support
- High-contrast accessibility
- Optimized for low-bandwidth connections

---

# 🚀 Development Roadmap

### Phase 1

- Project setup
- Mock data
- Data models

### Phase 2

- Reporting form
- Service directory
- Navigation

### Phase 3

- Interactive map
- Dashboard
- Upvotes
- localStorage persistence

### Phase 4

- Mobile optimization
- Toast notifications
- UI polish

---

# 📁 Project Structure

```text
src/
├── components/
├── data/
├── hooks/
├── pages/
├── lib/
├── App.tsx
├── main.tsx
└── index.css
```

---

# ⚙️ Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

---

# 🔮 Future Enhancements

- Backend integration
- User authentication
- Push notifications
- SMS alerts
- Admin dashboard
- Analytics
- Offline reporting

---

## ❤️ AbujaDirect

**Connecting Citizens. Improving Communities. Building a Better Abuja.**