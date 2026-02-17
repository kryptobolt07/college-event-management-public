# Quick Setup Guide 🚀

Follow these steps to get your College Event Management System running:

## Step 1: Supabase Setup (5 minutes)

### Create Supabase Project
1. Visit https://app.supabase.com
2. Click "New Project"
3. Enter project details:
   - Name: `college-events` (or your choice)
   - Database Password: (create a strong password)
   - Region: Choose closest to you
4. Wait 2-3 minutes for project creation

### Get Your Credentials
1. Once created, go to **Settings** → **API**
2. Find and copy:
   - **Project URL** (looks like: `https://xxxxx.supabase.co`)
   - **anon public key** (long string starting with `eyJ...`)

### Update .env.local
Open `.env.local` and paste your credentials:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...your-key-here
```

## Step 2: Create Database Tables (3 minutes)

1. In Supabase Dashboard, go to **SQL Editor**
2. Click **New Query**
3. Copy ALL SQL from `DATABASE_SCHEMA.md` (starting from line 11)
4. Paste into the SQL editor
5. Click **Run** or press Ctrl+Enter
6. You should see "Success. No rows returned"

## Step 3: Enable Google OAuth (5 minutes)

### Get Google Credentials
1. Go to https://console.cloud.google.com
2. Create new project or select existing
3. Go to **APIs & Services** → **Credentials**
4. Click **Create Credentials** → **OAuth 2.0 Client ID**
5. If prompted, configure OAuth consent screen first:
   - User Type: External
   - App name: College Events
   - User support email: your email
   - Developer contact: your email
6. Create OAuth Client ID:
   - Application type: **Web application**
   - Name: College Events Web
   - Authorized redirect URIs:
     - Add: `http://localhost:3000/auth/callback`
     - Add: `https://YOUR-PROJECT.supabase.co/auth/v1/callback`
       (Replace YOUR-PROJECT with your actual Supabase project ID)
7. Copy **Client ID** and **Client Secret**

### Configure Supabase
1. In Supabase Dashboard, go to **Authentication** → **Providers**
2. Find **Google** and click to expand
3. Toggle **Enable Sign in with Google** to ON
4. Paste your **Client ID**
5. Paste your **Client Secret**
6. Click **Save**

## Step 4: Run the Application

```bash
npm run dev
```

Open http://localhost:3000 in your browser!

## ✅ Verification Checklist

- [ ] Supabase project created
- [ ] `.env.local` updated with correct credentials
- [ ] Database tables created (check in Supabase → Table Editor)
- [ ] Google OAuth configured in Supabase
- [ ] Development server running
- [ ] Landing page loads at http://localhost:3000
- [ ] Can click "Sign In" and see Google login

## 🎯 First Steps After Setup

1. **Test Login**: Click "Get Started" → Sign in with Google
2. **Create Test Event** (as admin):
   - Go to `/admin`
   - Click "Create Event"
   - Add a test event
3. **Test Student View**:
   - Go to `/student`
   - See your test event
   - Try registering

## 🆘 Common Issues

### Issue: "Invalid login credentials"
**Solution**: Double-check Google OAuth setup in Supabase. Ensure redirect URLs match exactly.

### Issue: Events not showing
**Solution**: Make sure you ran ALL SQL commands from DATABASE_SCHEMA.md, including the RLS policies.

### Issue: "Failed to fetch"
**Solution**: Check `.env.local` has correct Supabase URL and key. Restart dev server after changing .env.

### Issue: Can't create events
**Solution**: RLS policies might be blocking. For testing, you can temporarily disable RLS:
```sql
ALTER TABLE comp_db DISABLE ROW LEVEL SECURITY;
```
(Re-enable for production!)

## 📚 Next Steps

- Read the full `README.md` for detailed documentation
- Customize the design in `app/globals.css`
- Add more fields to events as needed
- Deploy to Vercel when ready

---

Need help? Check the main README.md or Supabase documentation!
