# NexTemp - AI Automation Marketplace

A premium marketplace for AI workflows, built with React, Supabase, and Tailwind.

## Features
- **Mouse-interactive background**: Custom canvas animation.
- **Supabase Auth**: Magic Link login.
- **Content Gating**: Free vs Paid workflows.
- **Whop Integration**: Subscription modal and redirection logic.
- **Admin Panel**: `/admin` to upload JSON files and thumbnails.

## Setup
1. **Install Dependencies**: `npm install`
2. **Supabase Setup**:
   - Create a new project at [supabase.com](https://supabase.com).
   - Go to SQL Editor and run the content of `supabase_schema.sql`.
   - Update `constants.ts` with your Supabase URL and Anon Key.
3. **Run Locally**: `npm start`
4. **Deploy**:
   - Build: `npm run build`
   - Upload the `dist` or `build` folder to Netlify/Vercel.

## Admin
Navigate to `/#/admin` to upload new templates. You must be logged in.

## Whop Webhook
Deploy the Edge Function in `supabase/functions/whopWebhook` to handle subscription updates automatically.