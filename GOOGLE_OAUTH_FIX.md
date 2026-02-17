# Google OAuth Setup - Quick Fix Guide

## Current Error: 400 Bad Request

This error occurs because Google OAuth isn't fully configured in Supabase yet.

## Fix Steps:

### 1. Get Google OAuth Credentials (5 minutes)

**A. Go to Google Cloud Console:**
   - Visit: https://console.cloud.google.com
   - Sign in with your Google account

**B. Create/Select Project:**
   - Click "Select a project" at the top
   - Click "NEW PROJECT"
   - Name it: "College Events" (or your choice)
   - Click "CREATE"
   - Wait for project creation (30 seconds)

**C. Configure OAuth Consent Screen:**
   - In left menu: APIs & Services → OAuth consent screen
   - Choose "External" user type
   - Click "CREATE"
   - Fill in required fields:
     * App name: `College Events`
     * User support email: Your email
     * Developer contact: Your email
   - Click "SAVE AND CONTINUE"
   - Skip "Scopes" (click "SAVE AND CONTINUE")
   - Skip "Test users" (click "SAVE AND CONTINUE")
   - Click "BACK TO DASHBOARD"

**D. Create OAuth Credentials:**
   - In left menu: APIs & Services → Credentials
   - Click "+ CREATE CREDENTIALS" at top
   - Select "OAuth 2.0 Client ID"
   - Application type: "Web application"
   - Name: "College Events Web Client"
   
   **Authorized JavaScript origins:**
   - Add: `http://localhost:3000`
   - Add: `https://dtsgzuzjbgwqgeklcnng.supabase.co`
   
   **Authorized redirect URIs:**
   - Add: `http://localhost:3000/auth/callback`
   - Add: `https://dtsgzuzjbgwqgeklcnng.supabase.co/auth/v1/callback`
   
   - Click "CREATE"
   - **COPY** the Client ID (starts with numbers)
   - **COPY** the Client Secret
   - Click "OK"

### 2. Configure Supabase (2 minutes)

**A. Go to Supabase Dashboard:**
   - Visit: https://app.supabase.com
   - Select your project: dtsgzuzjbgwqgeklcnng

**B. Enable Google Provider:**
   - Left menu: Authentication → Providers
   - Find "Google" in the list
   - Click to expand
   - Toggle "Enable Sign in with Google" to **ON**
   
**C. Add Google Credentials:**
   - Paste your **Client ID** from Google
   - Paste your **Client Secret** from Google
   - Click "Save"

### 3. Test Again

1. Go back to: http://localhost:3000/login
2. Click "Continue with Google"
3. Should now redirect to Google sign-in page
4. Sign in with your Google account
5. Should redirect back to your app!

## Common Issues:

### Issue: Still getting 400 error
**Solution**: 
- Double-check redirect URLs match EXACTLY
- Make sure you clicked "Save" in Supabase
- Wait 30 seconds for Supabase to update
- Clear browser cache and try again

### Issue: "redirect_uri_mismatch" error
**Solution**:
- In Google Cloud Console, verify redirect URIs include:
  - `https://dtsgzuzjbgwqgeklcnng.supabase.co/auth/v1/callback`
  - `http://localhost:3000/auth/callback`

### Issue: "Access blocked: This app's request is invalid"
**Solution**:
- Make sure OAuth consent screen is configured
- Add your email as a test user if app is in "Testing" mode

## Quick Checklist:

- [ ] Google Cloud project created
- [ ] OAuth consent screen configured
- [ ] OAuth 2.0 Client ID created
- [ ] Client ID and Secret copied
- [ ] Supabase Google provider enabled
- [ ] Credentials pasted in Supabase
- [ ] Redirect URLs match exactly
- [ ] Clicked "Save" in Supabase

## After Setup Works:

Once Google OAuth is working, you can:
1. ✅ Sign in with any Google account
2. ✅ Access student dashboard
3. ✅ Access admin dashboard
4. ✅ Create and manage events
5. ✅ View calendar

---

**Need more help?** Check the full SETUP_GUIDE.md or Supabase documentation.
