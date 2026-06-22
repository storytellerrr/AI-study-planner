# StudyAI - AI Study Timetable Optimizer

A modern, responsive, production-ready frontend MVP for an AI-powered study timetable optimizer. Built with **Next.js 15** (App Router), **TypeScript**, **Tailwind CSS v4**, and **Shadcn UI**.

## Features

### Authentication Module
- Login, Register, and Forgot Password pages at `/auth/*`
- Form validation using **Zod** schemas
- JWT token storage (localStorage/sessionStorage based on "remember me")
- Protected route guard with automatic redirect
- Loading states and error handling

### Dashboard
- Overview widgets: Total Courses, Hours This Week, Study Streak, Completed Sessions
- Upcoming study sessions list
- Course progress breakdown with progress bars
- Quick action links

### Course Management
- Full CRUD: list, create (`/courses/new`), edit (`/courses/[id]`), delete
- Search courses by title/description
- Filter by priority (low/medium/high)
- Course cards with color coding, difficulty, deadline, and progress

### Timetable Module
- **Weekly calendar view** — 7-day × 13-hour grid with colored session blocks
- **Daily agenda view** — sessions grouped by day with completion toggles
- Week navigation with today highlighting
- Mark sessions as completed

### Progress Tracker
- **Weekly study hours** bar chart (Recharts)
- **Course time distribution** pie chart
- Per-course progress breakdown with completion rates
- Stat cards: hours, streak, completion rate, avg session duration

### AI Study Assistant
- ChatGPT-like chat interface with conversation sidebar
- **Markdown rendering** with `react-markdown` + `remark-gfm`
- **Syntax-highlighted code blocks** with `react-syntax-highlighter`
- Copy message functionality
- Typing indicator with animated dots
- Auto-scroll to latest message
- Create/delete conversations

### Settings
- Profile editing (name, email, timezone)
- Notification preferences (email, reminders, weekly report, streak alerts)
- Appearance: Light / Dark / System theme toggle
- Account management: change password, delete account

### Design
- **Mobile-first responsive design** — works on desktop, tablet, and mobile
- Collapsible sidebar on desktop, slide-out sheet on mobile
- Dark/light mode with persistent theme (Zustand + localStorage)
- Modern educational SaaS aesthetic: minimalistic, professional, accessible

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript (strict mode) |
| Styling | Tailwind CSS v4 |
| Components | Shadcn UI v4 (base-ui) |
| State | Zustand |
| HTTP Client | Axios (with interceptors) |
| Validation | Zod |
| Charts | Recharts |
| Markdown | react-markdown + remark-gfm |
| Code Highlighting | react-syntax-highlighter |

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── (auth)/             # Auth group: login, register, forgot-password
│   ├── (dashboard)/        # Protected group: dashboard, courses, timetable, etc.
│   ├── layout.tsx          # Root layout with providers
│   └── page.tsx            # Landing page
├── components/
│   ├── ui/                 # Shadcn UI primitives
│   ├── layout/             # Sidebar, TopBar, MobileNav, AppShell, ThemeProvider
│   ├── dashboard/          # StatCard, UpcomingSessions widgets
│   └── charts/             # WeeklyHoursChart, CourseCompletionChart
├── features/
│   ├── auth/               # LoginForm, RegisterForm, ForgotPasswordForm, schemas
│   ├── courses/            # CourseCard, CourseForm, schemas
│   ├── timetable/          # WeeklyCalendar, DailyAgenda
│   ├── progress/           # (charts in components/charts)
│   └── ai-assistant/       # ChatMessage, ChatInput, ConversationSidebar, TypingIndicator
├── hooks/                  # useCourses, useSessions
├── lib/                    # cn() utility (Shadcn)
├── services/               # Axios client, auth/course/timetable/progress/assistant services
├── store/                  # Zustand stores: auth, theme, notifications
├── types/                  # TypeScript interfaces
├── utils/                  # Formatting helpers
└── constants/              # Navigation items, app config
```

## API Integration

All services fall back to mock data when the backend API is unavailable:

```
services/
├── api-client.ts           # Axios instance with JWT interceptors
├── auth.service.ts         # login, register, forgotPassword, getProfile
├── course.service.ts       # getAll, getById, create, update, delete
├── timetable.service.ts    # getSessions, getSlots, toggleSession, generate
├── progress.service.ts     # getStats, getDaily, getCourseProgress
└── assistant.service.ts    # getConversations, getMessages, sendMessage, etc.
```

Set `NEXT_PUBLIC_API_URL` in `.env.local` to point to your backend:

```bash
cp .env.example .env.local
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
