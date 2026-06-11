# NextGen Learn - Student Dashboard

This is a prototype for a responsive, animated student dashboard built using Next.js (App Router), Tailwind CSS, Framer Motion, and Supabase.

## Features
* **Bento Grid Layout**: A clean grid structure that adapts dynamically to desktop, tablet, and mobile screens.
* **Server-Side Fetching**: Database course data is fetched securely on the server using Server Components.
* **Transitions & Animations**: Staggered page load entries, layoutId-based sidebar snaps, and spring-physics hover states.
* **Interactive Logs**: A study-hours chart and activity contribution tracker.
* **Demo Mode**: If you run the app without Supabase keys, it automatically falls back to seeded mock data.

## Setup Instructions

### 1. Database Setup
Run this query in your Supabase SQL editor to create the `courses` table and seed some initial data:

```sql
create table courses (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  progress integer not null check (progress >= 0 and progress <= 100),
  icon_name text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

insert into courses (title, progress, icon_name) values
  ('Advanced React Patterns', 78, 'Atom'),
  ('Framer Motion Masterclass', 45, 'Sparkles'),
  ('Next.js Server Components', 90, 'Cpu'),
  ('TypeScript Deep Dive', 60, 'Code2');
```

### 2. Environment Variables
Create a `.env.local` file in the root folder:

```env
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
```

*If no keys are found, it runs in Demo Mode.*

### 3. Local Development
Install packages and start the dev server:

```bash
npm install
npm run dev
```

Open `http://localhost:3000` to view the dashboard.

## Code Architecture

* **Server/Client Split**: Data is queried in `src/app/page.tsx` (RSC) and passed to `src/components/DashboardShell.tsx` (Client component) which manages the active tab states, sidebar layouts, and animated transitions.
* **Styling**: Configured with Tailwind CSS v4. Theme colors, scrollbars, and neon glows are declared inside `src/app/globals.css`.
