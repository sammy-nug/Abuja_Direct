# AbujaDirect: Civic-Tech Platform for Gwarinpa, Abuja

## Executive Summary
AbujaDirect is a localized civic-tech solution designed for the residents of **Gwarinpa Estate, Abuja**. It bridges the communication gap between citizens and the Federal Capital Territory Administration (FCTA). The platform enables reporting of local infrastructure issues (roads, waste, water), provides a directory of government services, and tracks resolution progress on a public dashboard to foster accountability.

## Problem Analysis
**Target Location:** Gwarinpa, Abuja (one of the largest single-purpose housing estates in Africa).
**Core Problems:**
- **Infrastructure Decay:** Rapid population growth has strained roads and waste management.
- **Opacity:** Residents don't know which agency is responsible for what (AMAC vs. FCDA).
- **Inaction:** Reports made via traditional channels often go unacknowledged.
**Impact:** Deterioration of living standards, environmental health risks, and citizen frustration.

## Proposed Solution
- **Platform Name:** AbujaDirect
- **Mission Statement:** To empower Abuja residents with the tools to demand and track quality public service delivery.
- **Target Users:** Gwarinpa residents, local business owners, and FCTA/AMAC officials.
- **Value Proposition:** Real-time visibility into community issues and a direct line to service requirements without visiting an office.

## Feature Breakdown
1. **Citizen Issue Reporting:** Submit reports with category selection, photo simulation, and location tagging.
2. **Interactive Issue Map:** Leaflet-based map visualizing reported problems across Gwarinpa.
3. **Service Directory:** Searchable index of government offices (e.g., FCT Water Board, PHCN, AMAC) with requirements and contacts.
4. **Status Tracker:** Live tracking of reports (Submitted -> Under Review -> In Progress -> Resolved).
5. **Community Voting:** "Upvote" critical issues to help authorities prioritize based on resident demand.
6. **Transparency Dashboard:** Public statistics showing report volume and resolution efficiency.

## User Flow
1. **Reporting:** Citizen captures/selects an issue -> pins location on map -> submits.
2. **Review:** Issue appears on public feed with "Submitted" status.
3. **Update:** System (mocked for demo) transitions status to "Under Review" then "Resolved".
4. **Verification:** Reporting citizen receives a notification and can confirm resolution.

## Technical Architecture
- **Frontend:** React 18, Vite, TypeScript.
- **Styling:** Tailwind CSS, Shadcn UI.
- **Mapping:** React-Leaflet / Leaflet.
- **Data Persistence:** Browser `localStorage` (Session Requirement: No Supabase/Database).
- **Icons:** Lucide React.

## Database Design (Schema for UI State)
- **Reports:** `id, category, description, lat, lng, status (enum), upvotes, createdAt`
- **Agencies:** `id, name, description, contact, requirements`

## UI/UX Strategy
- **Mobile-First:** Optimized for common Android devices in Nigeria.
- **Accessibility:** High-contrast colors, clear typography, and multi-language support (English/Pidgin).
- **Low-Bandwidth:** Efficient SVG icons and lazy-loaded components.

## Implementation Plan

### Phase 1: Setup & Data Modeling (Frontend)
- Initialize project and folder structure.
- Define TypeScript interfaces for Reports and Agencies.
- Create mock data for Gwarinpa service directory.

### Phase 2: Core UI Components (Frontend)
- Build Navbar, Footer, and Page Layouts.
- Implement the "Service Directory" list and search functionality.
- Create the "Report" modal/form with location selection.

### Phase 3: Interactive Features (Frontend)
- Integrate Leaflet map to display report pins.
- Implement "Upvote" logic and status filtering on the dashboard.
- Set up `localStorage` sync for persistence within the session.

### Phase 4: Polish & Notifications (Quick Fix)
- Add toast notifications for user actions.
- Refine responsive layouts for mobile screens.
- Add "Pidgin" language tooltips for accessibility.

## Execution Handoff

**Plan status:** ready

**Dispatch order:**
1. frontend_engineer — Build core platform structure, reporting flow, and map integration.
2. quick_fix_engineer — Refine UI polish and mobile responsiveness.

**Per-agent instructions:**
### 1. frontend_engineer
- **Phases:** 1, 2, 3
- **Scope:** Create a multi-view application (Home, Map, Directory, Profile/My Reports).
- **Specific Tasks:**
  - Build a reporting form that captures category (Waste, Roads, etc.) and location.
  - Use `react-leaflet` to show a map of Gwarinpa with custom pins for reports.
  - Implement a `useReports` hook for `localStorage` persistence.
  - Build the Service Directory using mock data.
- **Files:** `src/App.tsx`, `src/components/Map.tsx`, `src/components/ReportForm.tsx`, `src/data/mockAgencies.ts`
- **Acceptance criteria:** A user can submit a report, see it on the map, and search for the "FCT Water Board" in the directory.

### 2. quick_fix_engineer
- **Phases:** 4
- **Scope:** Visual refinement and mobile optimization.
- **Specific Tasks:**
  - Ensure the map is usable on small mobile screens (proper zoom/touch).
  - Add "Toast" feedback when a report is submitted.
  - Style status badges with distinct colors (Amber for "Under Review", Green for "Resolved").
- **Acceptance criteria:** UI feels professional, responsive, and provides clear feedback on user actions.

**Do not dispatch:** supabase_engineer (Out of scope for this session).
