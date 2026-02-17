# Database Schema for College Event Management System

## Setup Instructions

1. Go to your Supabase project dashboard
2. Navigate to SQL Editor
3. Run the following SQL commands to create the tables

## SQL Schema

```sql
-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Student Table
CREATE TABLE student_db (
  student_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  competition_id UUID REFERENCES comp_db(comp_id),
  competition TEXT,
  student_name TEXT NOT NULL,
  student_sapid TEXT UNIQUE NOT NULL,
  student_depart TEXT,
  student_gmail TEXT UNIQUE NOT NULL,
  student_pass TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Competition/Event Table
CREATE TABLE comp_db (
  comp_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  comp_name TEXT NOT NULL,
  comp_type TEXT,
  comp_hours INTEGER,
  comp_method TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Admin Table
CREATE TABLE admin_db (
  admin_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  student_id UUID REFERENCES student_db(student_id),
  admin_dept TEXT,
  admin_name TEXT NOT NULL,
  admin_gmail TEXT UNIQUE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better query performance
CREATE INDEX idx_student_gmail ON student_db(student_gmail);
CREATE INDEX idx_student_sapid ON student_db(student_sapid);
CREATE INDEX idx_comp_name ON comp_db(comp_name);
CREATE INDEX idx_admin_gmail ON admin_db(admin_gmail);

-- Enable Row Level Security (RLS)
ALTER TABLE student_db ENABLE ROW LEVEL SECURITY;
ALTER TABLE comp_db ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_db ENABLE ROW LEVEL SECURITY;

-- RLS Policies for student_db
CREATE POLICY "Students can view their own data" ON student_db
  FOR SELECT USING (auth.uid()::text = student_gmail);

CREATE POLICY "Students can update their own data" ON student_db
  FOR UPDATE USING (auth.uid()::text = student_gmail);

-- RLS Policies for comp_db (public read, admin write)
CREATE POLICY "Anyone can view competitions" ON comp_db
  FOR SELECT USING (true);

CREATE POLICY "Admins can insert competitions" ON comp_db
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM admin_db WHERE admin_gmail = auth.uid()::text
    )
  );

-- RLS Policies for admin_db
CREATE POLICY "Admins can view all admin data" ON admin_db
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM admin_db WHERE admin_gmail = auth.uid()::text
    )
  );
```

## Authentication Setup

### Enable Google OAuth Provider

1. Go to Supabase Dashboard → Authentication → Providers
2. Enable Google provider
3. Add your Google OAuth credentials:
   - Client ID
   - Client Secret
4. Add authorized redirect URLs:
   - `http://localhost:3000/auth/callback` (for development)
   - Your production URL callback

### Important Notes

- **Supabase Auth** handles user authentication (email/password are stored securely by Supabase)
- The `student_pass` field in `student_db` is for additional application-level data if needed
- For Google OAuth, users won't have passwords - authentication is handled by Google
- User emails from Google OAuth will be stored in Supabase's `auth.users` table automatically
