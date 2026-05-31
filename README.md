# 🎓 EDUVERSE X — AI-Powered Autonomous University Operating System

<div align="center">

**The most advanced AI-powered university ecosystem ever designed**

*Combining CMS, LMS, SIS, ERP, Placement, Alumni, AI Knowledge, Digital Twin, Analytics, and Real-Time Communication into a single futuristic operating system.*

[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript)](https://typescriptlang.org)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)](https://react.dev)
[![Node.js](https://img.shields.io/badge/Node.js-22-339933?logo=nodedotjs)](https://nodejs.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06B6D4?logo=tailwindcss)](https://tailwindcss.com)
[![MongoDB](https://img.shields.io/badge/MongoDB-7-47A248?logo=mongodb)](https://mongodb.com)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169E1?logo=postgresql)](https://postgresql.org)

</div>

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** 22+ 
- **MongoDB** 7+ (running on localhost:27017)
- **PostgreSQL** 16+ (optional for Phase 2+)
- **Redis** 7+ (optional for queues)
- **Ollama** (optional for AI features) — [ollama.com](https://ollama.com)

### Installation

```bash
# Clone & navigate
cd "d:\Sanmarga Webstie"

# Install frontend dependencies
cd apps/web && npm install

# Install backend dependencies  
cd ../server && npm install

# Start development servers (in separate terminals)

# Terminal 1 — Backend API (port 5000)
cd apps/server
npx tsx watch src/server.ts

# Terminal 2 — Frontend (port 5173)
cd apps/web
npm run dev
```

### Demo Accounts

| Role | Email | Password |
|------|-------|----------|
| 👔 Chairman | chairman@sanmarga.edu | admin123 |
| 👨‍🏫 Faculty | faculty@sanmarga.edu | admin123 |
| 🎓 Student | student@sanmarga.edu | admin123 |
| ⚙️ Super Admin | admin@sanmarga.edu | admin123 |
| 👨‍👩‍👧 Parent | parent@sanmarga.edu | admin123 |
| 📋 HOD | hod@sanmarga.edu | admin123 |
| 📚 Librarian | librarian@sanmarga.edu | admin123 |
| 💼 Placement | placement@sanmarga.edu | admin123 |

### AI Setup (Optional)

```bash
# Install Ollama
winget install Ollama.Ollama

# Pull a model
ollama pull deepseek-r1

# Ollama runs automatically at http://localhost:11434
```

---

## 🏗️ Architecture

```
EDUVERSE X
├── apps/
│   ├── web/                 # React 19 + Vite + Tailwind v4
│   └── server/              # Express.js + TypeScript
├── docker/                  # Docker Compose + Nginx
├── .github/workflows/       # CI/CD Pipeline
└── packages/                # Shared types & validators
```

### Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 19, TypeScript, Tailwind CSS v4, ShadCN UI, Framer Motion, Redux Toolkit, React Query |
| **Backend** | Node.js 22, Express.js 5, TypeScript, Socket.IO, BullMQ |
| **Database** | PostgreSQL (Prisma), MongoDB (Mongoose), Redis |
| **AI** | Ollama, DeepSeek, LangChain, RAG Architecture |
| **Infrastructure** | Docker, Nginx, GitHub Actions CI/CD |

---

## 📋 Features (Phase 1)

### ✅ Public College Website (8 Pages)
- Home page with hero, stats, features, testimonials
- About page with vision/mission, values, timeline
- Departments directory with programs & faculty counts
- Admissions with process steps, fee table, deadlines
- Faculty directory with search & department filters
- Events & News with category filtering
- Photo Gallery with masonry layout & lightbox
- Contact with form & info

### ✅ Authentication & Authorization
- JWT with refresh tokens
- RBAC for 14 user roles
- Demo account seeding
- Protected routes
- Session management

### ✅ Dashboards
- **Chairman Mission Control** — KPIs, revenue charts, radar, risk indicators, AI recommendations
- **Student Dashboard** — Schedule, attendance ring, grades, assignments
- **Faculty Dashboard** — Classes, attendance marking, performance charts, submissions

### ✅ AI Assistant (EduBot)
- Persistent slide-out panel on every page
- Streaming responses from Ollama
- 10 specialized AI agents
- Context-aware system prompts
- Three-dot typing animation
- Graceful offline fallback

### ✅ Design System
- Glassmorphism panels
- Neomorphic cards
- Aurora & particle effects
- Animated gradients
- Skeleton loaders
- Dark mode (Light mode ready)
- Mobile responsive + bottom nav

### ✅ Infrastructure
- Docker Compose (PostgreSQL, MongoDB, Redis, Nginx)
- GitHub Actions CI/CD
- Prisma schema (35+ entities)
- MongoDB models (5 collections)
- WebSocket real-time system

---

## 🗺️ Roadmap

- [ ] **Phase 2** — Academic Core (Attendance, Timetable, Exams)
- [ ] **Phase 3** — CMS No-Code Website Builder
- [ ] **Phase 4** — Extended Dashboards (11 more roles)
- [ ] **Phase 5** — Placement & Finance
- [ ] **Phase 6** — Library, Hostel & Campus Social
- [ ] **Phase 7** — Multi-Agent AI & Digital Twin
- [ ] **Phase 8** — Production Deployment & Monitoring

---

## 📄 License

MIT © EDUVERSE X Team
