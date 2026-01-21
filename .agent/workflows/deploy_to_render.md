---
description: Deploy the Pharmacy System to Render.com
---

# Deploying to Render.com

This guide will help you deploy your Node.js Pharmacy System to Render, a popular cloud hosting platform.

## Prerequisites

1.  **Git Repository**: Your code must be pushed to a Git repository (GitHub, GitLab, or Bitbucket).
2.  **Render Account**: Create a free account at [render.com](https://render.com).

## Changes Made for Deployment
We have already prepared your local code:
- Updated `server.js` to use `process.env.PORT` (required by hosting providers).
- Updated `package.json` with a `start` script (`node server.js`).

## Deployment Steps

1.  **Push to GitHub**:
    - If you haven't already, commit your changes and push your project to a GitHub repository.

2.  **Create Web Service on Render**:
    - Log in to your Render dashboard.
    - Click **"New +"** and select **"Web Service"**.
    - Connect your GitHub account and select your **Pharmacy System** repository.

3.  **Configure Service**:
    - **Name**: Give your service a name (e.g., `pharmacy-system`).
    - **Region**: Choose the one closest to you.
    - **Branch**: `main` (or your working branch).
    - **Root Directory**: Leave blank (unless your app is in a subfolder).
    - **Runtime**: **Node** (Render should auto-detect this).
    - **Build Command**: `npm install` (Render should auto-detect this).
    - **Start Command**: `npm start` (Render should auto-detect this).
    - **Plan Type**: Select **Free**.

4.  **Deploy**:
    - Click **"Create Web Service"**.
    - Render will start building your application. Watch the logs for "Build Successful" and "Server running...".

5.  **Access Your App**:
    - Once deployed, Render will provide a URL (e.g., `https://pharmacy-system.onrender.com`).
    - Open this URL in your browser to test the application.

## Important Note on Data Persistence
Since this application uses local JSON files (`data/*.json`) as a database:
- **Data Reset**: Every time you redeploy or the server restarts (which happens occasionally on free tiers), any **new data added via the app will be lost** and reset to the original files in your Git repo.
- **Production Solution**: For a real production app, you would connect to an external database like MongoDB (Atlas) or PostgreSQL (Render provides this too).

## Troubleshooting
- **Build Failed?**: Check the logs. Ensure all dependencies are in `package.json` (we added `express`, `cors`, `body-parser`).
- **App Crashes?**: Check if the `start` command is running `node server.js`.
