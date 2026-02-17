# QUICK FIX: Enable Google OAuth in Supabase

## Error: "Unsupported provider: provider is not enabled"

This means Google OAuth is NOT enabled in your Supabase project.

## Solution (Choose One):

### Option 1: Enable with Existing Google Credentials (If you have them)

1. Go to: https://app.supabase.com
2. Select project: dtsgzuzjbgwqgeklcnng
3. Left menu: **Authentication** → **Providers**
4. Find **Google** and click to expand
5. Toggle **"Enable Sign in with Google"** to ON
6. Enter your Google **Client ID**
7. Enter your Google **Client Secret**
8. Click **Save**
9. Test again!

### Option 2: Get Google Credentials First (If you don't have them)

#### A. Create Google OAuth Credentials:

1. **Go to Google Cloud Console:**
   - Visit: https://console.cloud.google.com
   - Sign in with Google

2. **Create New Project:**
   - Click "Select a project" dropdown at top
   - Click "NEW PROJECT"
   - Project name: `College Events`
   - Click "CREATE"

3. **Configure OAuth Consent Screen:**
   - Left menu: **APIs & Services** → **OAuth consent screen**
   - User Type: Select **External**
   - Click **CREATE**
   
   Fill in:
   - App name: `College Events`
   - User support email: `your-email@gmail.com`
   - Developer contact: `your-email@gmail.com`
   - Click **SAVE AND CONTINUE**
   - Click **SAVE AND CONTINUE** (skip Scopes)
   - Click **SAVE AND CONTINUE** (skip Test users)
   - Click **BACK TO DASHBOARD**

4. **Create OAuth Client ID:**
   - Left menu: **APIs & Services** → **Credentials**
   - Click **+ CREATE CREDENTIALS**
   - Select **OAuth 2.0 Client ID**
   - Application type: **Web application**
   - Name: `College Events Web`
   
   **Authorized JavaScript origins:**
   ```
   http://localhost:3000
   https://dtsgzuzjbgwqgeklcnng.supabase.co
   ```
   
   **Authorized redirect URIs:**
   ```
   http://localhost:3000/auth/callback
   https://dtsgzuzjbgwqgeklcnng.supabase.co/auth/v1/callback
   ```
   
   - Click **CREATE**
   - **COPY the Client ID** (save it somewhere)
   - **COPY the Client Secret** (save it somewhere)

#### B. Add to Supabase:

1. Go to: https://app.supabase.com
2. Select project: dtsgzuzjbgwqgeklcnng
3. Left menu: **Authentication** → **Providers**
4. Find **Google** and click to expand
5. Toggle **"Enable Sign in with Google"** to **ON**
6. Paste **Client ID** from Google
7. Paste **Client Secret** from Google
8. Click **Save**

## Test It:

1. Go to: http://localhost:3000/login
2. Click "Continue with Google"
3. Should now redirect to Google sign-in! ✅

## Troubleshooting:

### Still getting error after enabling?
- Wait 30 seconds for Supabase to update
- Refresh the page
- Clear browser cache
- Try again

### Can't find Google in Providers list?
- Make sure you're in the right project
- Check you're in Authentication → Providers (not Settings)

### Google credentials not working?
- Verify redirect URIs match exactly
- Make sure OAuth consent screen is configured
- Check Client ID and Secret are correct

## Visual Guide:

**Supabase Dashboard Path:**
```
Supabase Dashboard
  └─ Your Project (dtsgzuzjbgwqgeklcnng)
      └─ Authentication (left sidebar)
          └─ Providers (tab)
              └─ Google (scroll down)
                  └─ Toggle ON + Add credentials
```

**Google Cloud Console Path:**
```
Google Cloud Console
  └─ Select/Create Project
      └─ APIs & Services
          ├─ OAuth consent screen (configure first)
          └─ Credentials
              └─ Create OAuth 2.0 Client ID
```

---

**Once enabled, your login will work perfectly!** 🚀
