# kulithalaiBanana – Next.js + Telegram Bot

## Overview
This repository contains a **Next.js** web application that handles order creation and sends notifications via **EmailJS** and **Telegram**. All server‑side logic (Telegram webhook, Supabase admin client, email sending) lives inside the Next.js API routes, so it can be deployed **as a single Vercel project**—no separate bot server is required.

## Quick start (local development)
```bash
# Install dependencies
npm ci

# Copy the env example and fill in your values
cp .env.example .env.local
# Edit .env.local – add your Supabase URL, keys, Telegram bot token, etc.

# Run the dev server
npm run dev
```
The app will be available at `http://localhost:3000`.

## Deploy to Vercel (Option 1 – everything inside the repo)
1. **Create a Vercel project** and connect it to this GitHub repo.
2. **Add the required environment variables** in the Vercel dashboard (Settings → Environment Variables):
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `EMAILJS_SERVICE_ID`
   - `EMAILJS_TEMPLATE_ID`
   - `EMAILJS_PUBLIC_KEY`
   - `EMAILJS_PRIVATE_KEY`
   - `TELEGRAM_BOT_TOKEN`
   - `TELEGRAM_ADMIN_CHAT_ID`
   - (any others you use)
3. Vercel automatically detects the **`vercel.json`** file we added, which tells Vercel to use the Next.js builder and route API calls correctly.
4. **Deploy** – Vercel will build the app (`npm run build`) and expose the API routes, including the Telegram webhook at:
   ```
   https://<your‑project>.vercel.app/api/telegram
   ```
5. **Set the Telegram webhook** (run once, from a terminal where you have the token):
   ```bash
   curl -X POST "https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/setWebhook" \
        -d "url=https://<your‑project>.vercel.app/api/telegram"
   ```
   Replace `<your‑project>` with your Vercel sub‑domain.
6. Test the bot by sending a message to it or placing a new order – the admin chat should receive a Telegram notification.

## Security notes
- **Never commit** `.env.local` or any real secrets. The `.gitignore` already excludes `*.env*` files.
- All secrets are stored as **Vercel environment variables**, which are never exposed to the client‑side JavaScript.
- The Telegram webhook is a **server‑less function**, so Vercel scales it on demand and you don’t need a persistent server.

## License & Contributions
Feel free to fork, open issues, or submit PRs. This project is licensed under the MIT License.
