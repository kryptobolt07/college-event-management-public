# Admin Setup - Quick Guide

## How It Works

✅ **One login page** (`/login`) for everyone  
✅ System checks if email is in `admin_db` table  
✅ Admins → redirected to `/admin`  
✅ Students → redirected to `/student`  

## Setup Steps

### 1. Create Database Tables

Go to **Supabase Dashboard** → **SQL Editor** and run the SQL from `DATABASE_SCHEMA.md`

### 2. Add Admin User

**Option A: Supabase Dashboard (Easiest)**
1. Go to **Table Editor** → `admin_db` → **Insert row**
2. Fill in:
   - `admin_name`: Your Name
   - `admin_gmail`: your@email.com
   - `admin_dept`: Your Department

**Option B: SQL Editor**
```sql
INSERT INTO admin_db (admin_name, admin_gmail, admin_dept)
VALUES ('Your Name', 'your@email.com', 'Your Department');
```

### 3. Create Auth User

1. Go to **Authentication** → **Users** → **Add User**
2. Email: `your@email.com` (must match step 2!)
3. Password: Choose a secure password

### 4. Test Login

1. Go to `http://localhost:3000/login`
2. Sign in with your email/password
3. You should see "Welcome admin!" and be redirected to `/admin`

## That's It!

- Students use the same `/login` page but go to `/student`
- Add more admins by repeating steps 2-3
- Remove admin access by deleting from `admin_db` table

## Troubleshooting

**Can't log in as admin?**
- Make sure email in `admin_db` matches email in Supabase Auth exactly
- Check you created the user in Authentication → Users

**Terminal script?**
```bash
node scripts/create-admin.js
```
(Requires database tables to exist first)
