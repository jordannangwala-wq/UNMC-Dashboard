# UNMC Dashboard — Netlify Deployment Guide
## Live prices + AI intelligence, fully hosted, free tier

---

## What you need (all free)
- A GitHub account — github.com
- A Netlify account — netlify.com
- Your MetalPriceAPI key — metalpriceapi.com (100 free calls/month)
- Your Anthropic API key — console.anthropic.com

---

## Step 1 — Upload the project to GitHub

1. Go to github.com and sign in
2. Click the green **New** button to create a new repository
3. Name it `unmc-dashboard`, set it to **Private**, click **Create repository**
4. On your computer, open the `unmc-dashboard` folder you downloaded
5. Drag all files into the GitHub repository page
   OR use GitHub Desktop (desktop.github.com) to upload the folder
6. Click **Commit changes**

Your repository should contain:
```
unmc-dashboard/
├── index.html
├── netlify.toml
└── netlify/
    └── functions/
        ├── prices.js
        └── claude.js
```

---

## Step 2 — Deploy to Netlify

1. Go to netlify.com and sign in (use your GitHub account to sign in — easiest)
2. Click **Add new site** → **Import an existing project**
3. Click **Deploy with GitHub**
4. Select your `unmc-dashboard` repository
5. Leave all build settings as default — Netlify will read `netlify.toml` automatically
6. Click **Deploy site**

Netlify will give you a URL like `https://random-name-123.netlify.app`
You can rename this to something like `unmc-dashboard.netlify.app` in Site Settings.

---

## Step 3 — Add your API keys as environment variables

This is the critical step — keys go here, never in the code.

1. In Netlify, go to your site → **Site configuration** → **Environment variables**
2. Click **Add a variable** and add these two:

| Key | Value |
|-----|-------|
| `METAL_PRICE_API_KEY` | Your MetalPriceAPI key (from metalpriceapi.com dashboard) |
| `ANTHROPIC_API_KEY` | Your Anthropic API key (from console.anthropic.com) |

3. Click **Save**
4. Go to **Deploys** → click **Trigger deploy** → **Deploy site**
   (Netlify needs to redeploy to pick up the new environment variables)

---

## Step 4 — Test it

1. Open your Netlify URL (e.g. `https://unmc-dashboard.netlify.app`)
2. Log in with your Supabase credentials
3. Go to **Market Intelligence** → **Commodity Intelligence Hub**
4. Click **Fetch Live Prices** — you should see real prices appear within a few seconds
5. Click any mineral → the executive brief loads with live price in the header

---

## What each environment variable does

**METAL_PRICE_API_KEY**
Used by `netlify/functions/prices.js` to call MetalPriceAPI on your behalf.
Free tier gives Gold (XAU) only. Paid tiers unlock Copper, Nickel, Tin, Cobalt etc.
The key is never sent to the browser — only the price result is.

**ANTHROPIC_API_KEY**
Used by `netlify/functions/claude.js` to generate AI market intelligence briefs.
Each brief costs approximately $0.01–0.02 in API usage.
The key is never sent to the browser.

---

## Upgrading live price coverage

When you subscribe to a MetalPriceAPI paid plan, open `netlify/functions/prices.js`
and uncomment additional symbols in the SYMBOL_MAP object:

```javascript
const SYMBOL_MAP = {
  Gold:      { sym: "XAU", unit: "/oz" },  // free tier
  Silver:    { sym: "XAG", unit: "/oz" },  // paid
  Copper:    { sym: "XCU", unit: "/t"  },  // paid
  Nickel:    { sym: "NI",  unit: "/t"  },  // paid
  Tin:       { sym: "TIN", unit: "/t"  },  // paid
  Cobalt:    { sym: "LCO", unit: "/t"  },  // paid
  // ... add more as needed
};
```

Commit the change → Netlify auto-redeploys → live prices appear immediately.

---

## Costs summary

| Service | Cost |
|---------|------|
| GitHub (private repo) | Free |
| Netlify (hosting + functions) | Free (125k function calls/month) |
| MetalPriceAPI (Gold only) | Free (100 calls/month) |
| MetalPriceAPI (all metals) | ~$15–50/month |
| Anthropic API (intelligence briefs) | ~$0.01–0.02 per brief |

---

## Troubleshooting

**Prices show "Could not fetch live prices"**
→ Check your METAL_PRICE_API_KEY is set correctly in Netlify environment variables
→ Trigger a new deploy after adding variables

**Intelligence brief fails to load**
→ Check your ANTHROPIC_API_KEY is set correctly
→ Check Anthropic account has credit balance at console.anthropic.com

**Login doesn't work**
→ Your Supabase credentials are embedded in index.html — these are unchanged

**Netlify function logs**
→ Netlify dashboard → Functions → click a function → view logs
→ Useful for debugging API errors
