# StudyAI - AI Study Timetable Optimizer

A modern, responsive web application for AI-powered study timetable optimization built with Next.js 15, TypeScript, Tailwind CSS, and Shadcn UI.

## Features

- **AI Timetable Generator** - Configure preferences and let AI create optimized study schedules
- **Dashboard** - Overview of study hours, streaks, upcoming sessions, and subject progress
- **Subject Management** - Add, edit, and delete subjects with priorities and weekly goals
- **Weekly Timetable** - Interactive calendar view with week/list toggle
- **Progress Tracking** - Charts and stats for daily activity and per-subject performance
- **Authentication** - Login, signup, and forgot password flows
- **Dark Mode** - Full light/dark theme support
- **Responsive Design** - Works on desktop, tablet, and mobile

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Components**: Shadcn UI
- **Icons**: Lucide React
- **Charts**: Custom bar charts + Recharts (available)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Project Structure

```
src/
  app/
    (auth)/          # Auth pages (login, signup, forgot-password)
    (dashboard)/     # Authenticated pages with sidebar layout
      dashboard/     # Main dashboard
      subjects/      # Subject management
      timetable/     # Weekly timetable view
      generate/      # AI timetable generator
      progress/      # Progress tracking
      settings/      # User settings
    page.tsx         # Landing page
  components/
    layout/          # AppShell, Sidebar, TopBar, MobileNav
    theme-provider   # Dark/light mode
    ui/              # Shadcn UI components
  lib/
    api.ts           # API service layer (with mock data fallback)
    mock-data.ts     # Mock data for development
    utils.ts         # Utility functions
  types/
    index.ts         # TypeScript interfaces
```

## API Integration

The frontend uses an API service layer (`src/lib/api.ts`) that falls back to mock data when the backend is unavailable. Set `NEXT_PUBLIC_API_URL` to point to your backend.
