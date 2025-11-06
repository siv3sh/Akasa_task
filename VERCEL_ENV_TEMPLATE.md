# Vercel Environment Variables Template

Copy these environment variables to your Vercel project settings.

## How to Add Environment Variables in Vercel

### Via Vercel Dashboard:
1. Go to your project on [vercel.com](https://vercel.com)
2. Click **Settings** tab
3. Click **Environment Variables** in the sidebar
4. Add each variable below

### Via Vercel CLI:
```bash
vercel env add VARIABLE_NAME
# Then enter the value when prompted
```

## Required Environment Variables

### For Production Deployment

| Variable Name | Value | Environment | Description |
|--------------|-------|-------------|-------------|
| `VITE_USE_MOCKS` | `false` | Production, Preview, Development | Disable mock data, use API |
| `VITE_API_BASE_URL` | `/api` | Production, Preview, Development | API base URL (relative path) |
| `NODE_ENV` | `production` | Production | Node environment |

## Environment Values

### VITE_USE_MOCKS
```
false
```
Set to `false` to use Vercel serverless API functions instead of mock data.

### VITE_API_BASE_URL
```
/api
```
Use relative path `/api` to use Vercel serverless functions deployed with the frontend.

**Alternative:** If you have a separate backend deployed elsewhere:
```
https://your-backend-api.com/api
```

### NODE_ENV
```
production
```
Standard Node.js environment variable for production mode.

## Quick Setup Commands

```bash
# Set all environment variables at once
vercel env add VITE_USE_MOCKS
# Enter: false

vercel env add VITE_API_BASE_URL
# Enter: /api

vercel env add NODE_ENV
# Enter: production
```

## Verify Environment Variables

After setting variables, verify them:

1. **Via Dashboard:** Settings → Environment Variables
2. **Via CLI:**
```bash
vercel env ls
```

## Notes

- ✅ All Vite environment variables must be prefixed with `VITE_`
- ✅ Changes to environment variables require redeployment
- ✅ Use separate values for Production, Preview, and Development if needed
- ✅ Never commit real `.env` files to version control

## For Local Development

Create `.env.local` in `akasa-insight-nexus-main/`:

```env
VITE_USE_MOCKS=true
VITE_API_BASE_URL=http://localhost:3001/api
```

This file is already ignored by `.gitignore`.

