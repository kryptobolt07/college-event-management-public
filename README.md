# College Event Management System 🎓

A comprehensive platform for organizing, managing, and participating in college competitions and events. Built with Next.js, Supabase, and PostgreSQL.

## 🌟 Features

### For Students
- **Google OAuth Authentication** - Secure sign-in with Google accounts
- **Event Discovery** - Browse all available college events and competitions
- **Easy Registration** - Register for events with a single click
- **Calendar View** - Visual calendar showing all upcoming events
- **Dashboard** - Track registered events and available opportunities

### For Administrators
- **Event Management** - Create, update, and delete events
- **CRUD Operations** - Full control over competition data
- **Statistics Dashboard** - Monitor event participation and engagement
- **Student Management** - View and manage student registrations

## 🛠️ Tech Stack

- **Frontend & Backend**: Next.js 16 (App Router)
- **Authentication**: Supabase Auth with Google OAuth
- **Database**: PostgreSQL (via Supabase)
- **Styling**: Tailwind CSS v4
- **Language**: TypeScript

## 📋 Prerequisites

- Node.js 20+ installed
- A Supabase account ([Create one here](https://supabase.com))
- Google OAuth credentials (for authentication)

## 🚀 Setup Instructions

### 1. Clone and Install Dependencies

\`\`\`bash
cd my-app
npm install
\`\`\`

### 2. Set Up Supabase

1. **Create a Supabase Project**
   - Go to [Supabase Dashboard](https://app.supabase.com)
   - Click "New Project"
   - Fill in project details and wait for setup to complete

2. **Get Your Supabase Credentials**
   - Go to Project Settings → API
   - Copy your `Project URL` and `anon public` key

3. **Update Environment Variables**
   - Open `.env.local` file
   - Replace the placeholders:
   \`\`\`env
   NEXT_PUBLIC_SUPABASE_URL=your_actual_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_actual_anon_key
   \`\`\`

### 3. Set Up Database Tables

1. Go to Supabase Dashboard → SQL Editor
2. Open `DATABASE_SCHEMA.md` in this project
3. Copy and run all SQL commands from the schema file
4. This will create:
   - `student_db` table
   - `comp_db` table (competitions/events)
   - `admin_db` table
   - All necessary indexes and Row Level Security policies

### 4. Configure Google OAuth

1. **Create Google OAuth Credentials**
   - Go to [Google Cloud Console](https://console.cloud.google.com)
   - Create a new project or select existing
   - Navigate to "APIs & Services" → "Credentials"
   - Click "Create Credentials" → "OAuth 2.0 Client ID"
   - Choose "Web application"
   - Add authorized redirect URIs:
     - `http://localhost:3000/auth/callback` (development)
     - `https://your-supabase-project.supabase.co/auth/v1/callback`
   - Copy Client ID and Client Secret

2. **Enable Google Provider in Supabase**
   - Go to Supabase Dashboard → Authentication → Providers
   - Find "Google" and enable it
   - Paste your Google Client ID and Client Secret
   - Save changes

### 5. Run the Development Server

\`\`\`bash
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

\`\`\`
my-app/
├── app/
│   ├── admin/              # Admin dashboard page
│   ├── auth/
│   │   └── callback/       # OAuth callback handler
│   ├── calendar/           # Calendar view page
│   ├── login/              # Login page
│   ├── student/            # Student dashboard page
│   ├── globals.css         # Global styles
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Landing page
├── lib/
│   ├── supabase/
│   │   ├── client.ts       # Client-side Supabase client
│   │   └── server.ts       # Server-side Supabase client
│   └── types/
│       └── database.ts     # TypeScript interfaces
├── .env.local              # Environment variables
└── DATABASE_SCHEMA.md      # Database schema documentation
\`\`\`

## 🎨 Pages Overview

### Landing Page (`/`)
- Beautiful gradient design with glassmorphism
- Feature highlights
- Call-to-action buttons

### Login Page (`/login`)
- Google OAuth sign-in
- Glassmorphic card design
- Error handling

### Student Dashboard (`/student`)
- View all available events
- Register for competitions
- Track registered events
- Statistics cards

### Admin Dashboard (`/admin`)
- Create new events
- View all events in table format
- Delete events
- Statistics overview

### Calendar View (`/calendar`)
- Interactive monthly calendar
- Upcoming events sidebar
- Quick statistics
- Month navigation

## 🗄️ Database Schema

### Tables

**student_db**
- `student_id` (UUID, Primary Key)
- `competition_id` (UUID, Foreign Key)
- `student_name` (TEXT)
- `student_sapid` (TEXT, Unique)
- `student_gmail` (TEXT, Unique)
- `student_pass` (TEXT)
- `student_depart` (TEXT)

**comp_db**
- `comp_id` (UUID, Primary Key)
- `comp_name` (TEXT)
- `comp_type` (TEXT)
- `comp_hours` (INTEGER)
- `comp_method` (TEXT)

**admin_db**
- `admin_id` (UUID, Primary Key)
- `student_id` (UUID, Foreign Key)
- `admin_name` (TEXT)
- `admin_gmail` (TEXT, Unique)
- `admin_dept` (TEXT)

## 🔒 Security Features

- **Row Level Security (RLS)** enabled on all tables
- Students can only view/edit their own data
- Admins have elevated permissions
- Google OAuth for secure authentication
- Environment variables for sensitive data

## 🎯 Usage

### As a Student
1. Sign in with Google account
2. Browse available events on the dashboard
3. Click "Register Now" to register for events
4. View calendar for event scheduling
5. Track your registrations

### As an Administrator
1. Sign in with Google account
2. Navigate to `/admin` dashboard
3. Click "Create Event" to add new competitions
4. Fill in event details (name, type, duration, method)
5. Manage existing events from the table
6. Monitor statistics

## 🚧 Future Enhancements

- [ ] Email notifications for event reminders
- [ ] Event categories and filtering
- [ ] Student profile pages
- [ ] Event attendance tracking
- [ ] Certificate generation
- [ ] Advanced analytics dashboard
- [ ] Mobile app version
- [ ] Event feedback and ratings

## 📝 Notes

- **Authentication**: Supabase handles password hashing and security automatically
- **Google OAuth**: Users won't need passwords when using Google sign-in
- **Database**: All user emails from Google OAuth are stored in Supabase's `auth.users` table
- **RLS Policies**: Ensure proper data access control

## 🐛 Troubleshooting

### "Invalid login credentials" error
- Ensure Google OAuth is properly configured in Supabase
- Check that redirect URLs are correctly set

### Database connection issues
- Verify `.env.local` has correct Supabase credentials
- Ensure database tables are created using the schema

### Events not showing
- Check if RLS policies are properly set
- Verify data exists in `comp_db` table

## 📄 License

This project is created for educational purposes.

## 👥 Support

For issues or questions, please check:
- [Supabase Documentation](https://supabase.com/docs)
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

---

Built with ❤️ for college event management
