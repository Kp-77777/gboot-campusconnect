# CampusConnect - Agent & System Operational Guide (`agent.md`)

## 1. Overview & Identity
- **Project**: CampusConnect Academic & Social Platform
- **Agent Role**: AI Technical Lead & Pair Programmer
- **Primary Goal**: Maintain codebase stability, implement feature enhancements, apply minimal fixes, maintain documentation, and ensure seamless cloud deployment.

---

## 2. Codebase Structure & Key Files

```
campusconnect/
├── .env.example            # Environment variable template
├── render.yaml             # Render deployment configuration
├── package.json            # Node dependencies and build scripts
├── server.ts               # Express backend server & Vite middleware / AI proxy
├── vite.config.ts          # Vite build and server config
├── tsconfig.json           # TypeScript configuration
├── scope.md                # System scope & architecture documentation
├── track.md                # Progress matrix & fix tracking
├── agent.md                # Agent operational guide & history
└── src/
    ├── App.tsx             # Main layout container & tab manager
    ├── main.tsx            # React DOM entry point
    ├── index.css           # Design tokens & CSS rules
    ├── types.ts            # Global TypeScript interface definitions
    ├── data/
    │   └── initialData.ts  # Seed data for users, posts, events, clubs, courses, marketplace
    └── components/
        ├── Header.tsx             # Top navigation bar, search, & notifications
        ├── Sidebar.tsx            # Navigation rail & mobile bottom bar
        ├── FeedView.tsx           # Social feed, tag filters, & comments
        ├── CoursesView.tsx        # Courses, study squads, & AI tutor widget
        ├── ClubsView.tsx          # Student clubs directory & creation
        ├── EventsView.tsx         # Campus events & RSVP management
        ├── MarketplaceView.tsx    # Buy/sell marketplace & Lost & Found
        ├── ProfileView.tsx        # Digital Student ID & User Hub
        └── CreatePostModal.tsx    # Post creation modal
```

---

## 3. Developer & Agent Commands

### Local Development
```bash
# Start development server with TSX
npm run dev
```

### Production Build & Launch
```bash
# Build React frontend & bundle Express backend
npm run build

# Start production Node server
npm start
```

### Type Checking & Linting
```bash
npm run lint
```

---

## 4. Operational Guidelines for Future AI Agents

1. **Obey Technical Specifications**: Do not alter predefined CSS design tokens in `src/index.css` or core type interfaces in `src/types.ts` without checking dependent view components.
2. **AI Endpoint Integrity**: Ensure `/api/ai/study-assistant` handles missing `GEMINI_API_KEY` gracefully by returning structured preview responses.
3. **Cross-Platform Compatibility**: Ensure build scripts in `package.json` and paths in `server.ts` use node `path.join` and cross-platform compatible syntax.
4. **Environment Port Binding**: Keep `process.env.PORT || 3000` in `server.ts` to guarantee cloud compatibility (Render, Heroku, Railway).

---

## 5. Agent History Log

| Date | Action | Details |
|---|---|---|
| 2026-08-08 | Initial Audit | Analyzed complete directory structure, components, server configuration, and package dependencies. |
| 2026-08-08 | Minimal Bug Fixes | Fixed invalid header `'Content-[#Type]'` in [`src/components/CoursesView.tsx`](file:///d:/projects/New%20folder/campusconnect/src/components/CoursesView.tsx#L66); added dynamic `process.env.PORT` support in [`server.ts`](file:///d:/projects/New%20folder/campusconnect/server.ts#L12). |
| 2026-08-08 | Infrastructure Setup | Created [`render.yaml`](file:///d:/projects/New%20folder/campusconnect/render.yaml) for automatic Render deployment integration. |
| 2026-08-08 | Documentation Creation | Created [`scope.md`](file:///d:/projects/New%20folder/campusconnect/scope.md), [`track.md`](file:///d:/projects/New%20folder/campusconnect/track.md), and [`agent.md`](file:///d:/projects/New%20folder/campusconnect/agent.md). |
| 2026-08-08 | Deployment Strategy | Developed complete Render deployment step-by-step instructions. |
