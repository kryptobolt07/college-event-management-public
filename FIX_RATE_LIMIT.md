# Fix: Email Rate Limit Exceeded

## Error: "email rate limit exceeded"

This happens when Supabase limits email sending to prevent spam.

## Quick Fix (Recommended):

### Disable Email Confirmation in Supabase

This allows users to sign up instantly without email verification - perfect for testing!

**Steps:**

1. Go to: https://app.supabase.com
2. Select project: **dtsgzuzjbgwqgeklcnng**
3. Left sidebar: **Authentication** → **Providers**
4. Click on **Email** to expand
5. Find: **"Confirm email"** toggle
6. Turn it **OFF** (disable)
7. Click **Save**
8. Wait 30 seconds for changes to apply

**Now try signing up again!**

## What This Does:

- ✅ Users can sign up instantly
- ✅ No email verification needed
- ✅ No rate limit issues
- ✅ Perfect for development/testing
- ⚠️ Re-enable for production

## Alternative Solutions:

### Solution 1: Wait
- Wait 3-5 minutes for rate limit to reset
- Try signing up again

### Solution 2: Different Email
- Use a different email address
- Example: `user1@test.com`, `user2@test.com`, etc.

### Solution 3: Use Existing Account
- If you already created an account, just sign in
- Click "Already have an account? Sign In"
- Use your existing credentials

## After Disabling Email Confirmation:

You can:
1. ✅ Create unlimited accounts instantly
2. ✅ Sign up and sign in immediately
3. ✅ No email verification needed
4. ✅ Test the app freely

## For Production:

When deploying to production:
1. Re-enable "Confirm email" in Supabase
2. Configure email templates
3. Set up custom SMTP (optional)
4. Adjust rate limits if needed

## Test It:

After disabling email confirmation:

1. Go to: http://localhost:3000/login
2. Click "Don't have an account? Sign Up"
3. Enter:
   - Email: `student@test.com`
   - Password: `password123`
4. Click "Sign Up"
5. Should work instantly! ✅

---

**This is the easiest fix for development!** 🚀
