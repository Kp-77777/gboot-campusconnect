# CampusConnect - System Scope & Architecture Documentation

## 1. Executive Summary
**CampusConnect** is a comprehensive academic and social web platform engineered for university students, campus organizations, and academic departments. It bridges student engagement, course collaboration, peer study groups, event ticketing/RSVPs, a campus buy-sell marketplace, and AI-powered academic tutoring into a single unified application.

---

## 2. Technical Stack & Infrastructure

### Frontend Architecture
- **Framework**: React 19 (`react`, `react-dom`)
- **Build System**: Vite 6 (`vite`, `@vitejs/plugin-react`)
- **Styling**: TailwindCSS v4 (`@tailwindcss/vite`, `tailwindcss`) & Vanilla CSS design system
- **Iconography & Motion**: Lucide React (`lucide-react`) & Motion (`motion`)

### Backend & Middleware Architecture
- **Runtime Environment**: Node.js with TypeScript (`tsx`, `typescript`, `esbuild`)
- **Server Framework**: Express.js (`express`, `@types/express`)
- **AI Integration**: Google GenAI SDK (`@google/genai`) utilizing `gemini-2.5-flash` model
- **Environment Management**: `dotenv`

---

## 3. Core Functional Modules

### 3.1 Feed & Campus Announcements Wall (`FeedView.tsx`)
- Interactive campus social wall with real-time post filtering by categories (`STEM`, `Career`, `Events`, `StudyGroups`, `Sports`, `DormLife`, `General`).
- Interactive capabilities: Post creation modal, like toggles, comment threads, bookmarking, and link sharing.
- Support for pinned official announcements and rich media image attachments.

### 3.2 Events & Campus RSVPs (`EventsView.tsx`)
- Interactive campus event directory filtered by categories (`Academic`, `Social`, `Career`, `Sports`).
- RSVP tracking with real-time attendance counter updates and instant feedback toasts.
- Detailed modal views with date overlays, maps/locations, organized tags, and calendar reminders.

### 3.3 Student Clubs & Organizations (`ClubsView.tsx`)
- Directory of 50+ registered campus organizations.
- Membership state management ("Join/Leave Club"), meeting schedule info, and club creation flow.
- Filter views for "Explore All" vs "My Clubs".

### 3.4 Courses & AI Study Assistant (`CoursesView.tsx` + `server.ts`)
- Enrolled course tracking with active peer study group squads.
- **Campus AI Tutor**: Integrated Gemini 2.5 Flash API endpoint (`/api/ai/study-assistant`) providing structured study roadmaps, concept breakdowns, practice problem solutions, and exam preparation.
- Study squad registration and join/leave operations.

### 3.5 Student Marketplace & Lost & Found (`MarketplaceView.tsx`)
- Peer-to-peer textbook, electronics, furniture, and clothing exchange.
- Integrated "Lost & Found" report section.
- Direct contact modal connecting buyers with student seller emails.

### 3.6 Digital Student ID & User Hub (`ProfileView.tsx`)
- Official Digital Student ID card with dynamic QR/barcode simulation for library and campus entry.
- User profile editing (Name, Major, Academic Year, Bio).
- Centralized tracking for saved posts, joined clubs, enrolled courses, and RSVP'd events.

---

## 4. API Specification

| Endpoint | Method | Description | Request Payload | Response |
|---|---|---|---|---|
| `/api/health` | `GET` | Server health check endpoint | None | `{ status: 'ok', app: 'CampusConnect' }` |
| `/api/ai/study-assistant` | `POST` | AI Tutor concept breakdown | `{ question: string, context?: string }` | `{ answer: string, source: 'gemini' \| 'preview' \| 'fallback' }` |

---

## 5. System Environment Variables

- `GEMINI_API_KEY`: API key for Google Gemini AI (`gemini-2.5-flash`).
- `PORT`: Dynamic port assigned by host environment (defaults to `3000`).
- `NODE_ENV`: Runtime mode (`development` vs `production`).

---

## 6. Out of Scope for Initial Release
- Multi-tenant university authentication (SSO / OAuth2).
- Payment gateway processing for marketplace sales (handled via direct peer contact).
- Persistent SQL/NoSQL database storage (currently utilizes stateful react in-memory stores initialized with `initialData.ts`).
