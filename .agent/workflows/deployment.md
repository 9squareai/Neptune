---
description: How to build and deploy the 9S Simba application
---

# Deploying 9S Simba

This workflow guides you through deploying your Vite React application. We recommended using **Vercel** or **Netlify** for the easiest experience.

## Prerequisites
- You have run `npm install` successfully.
- You have a Vercel or Netlify account.

## Option 1: Vercel (Recommended)
Vercel is optimized for frontend frameworks and requires zero configuration for Vite.

1. **Build the project** (Optional, to verify no errors):
   ```bash
   npm run build
   ```

2. **Deploy using Vercel CLI**:
   Run the following command in your terminal project root:
   ```bash
   npx vercel
   ```

3. **Follow the Prompts**:
   - **Set up and deploy?** [Y]
   - **Which scope?** [Select your account]
   - **Link to existing project?** [N]
   - **Project Name**: `9s-simba`
   - **Directory**: `./` (Default)
   - **Want to modify settings?** [N] (Default settings work automatically)

4. **Visit your URL**:
   The CLI will provide a `Production: https://...` link.

## Option 2: Netlify
1. **Deploy using Netlify CLI**:
   ```bash
   npx netlify deploy --prod
   ```
2. **Settings**:
   - **Publish directory**: `dist`

## Option 3: Manual Static Hosting
If you want to host it on any static server (like GitHub Pages or an S3 bucket):

1. **Build**:
   ```bash
   npm run build
   ```
2. **Upload**:
   - Upload the contents of the `dist` folder to your server.
