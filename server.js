/**
 * COD Account Recovery Helper — Express Backend
 * Serves the static frontend and exposes a lightweight API
 * for generating recovery guides (no user data stored or logged).
 *
 * Run:  npm install && node server.js
 * Port: 3000 (or set PORT env variable)
 */

const express  = require('express');
const path     = require('path');
const cors     = require('cors');

const app  = express();
const PORT = process.env.PORT || 3000;

/* ── Middleware ── */
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));  // serves index.html, style.css, app.js

/* ── Recovery data (mirrors app.js data for server-side use) ── */
const recoveryData = {
  activision: {
    title: "Activision Account Recovery",
    subtitle: "Follow these official steps to reset your Activision credentials.",
    steps: [
      { step: 1, title: "Go to the Activision Account Portal", url: "https://accounts.activision.com" },
      { step: 2, title: "Click \"Forgot Password\"" },
      { step: 3, title: "Enter your registered email address" },
      { step: 4, title: "Check your inbox for the reset email" },
      { step: 5, title: "Click the reset link and set a new password" },
      { step: 6, title: "Log in to COD Mobile via Activision" },
      { step: 7, title: "Enable 2FA immediately", url: "https://s.activision.com/activision/profile" }
    ],
    officialLinks: [
      { label: "Activision Account Login",    url: "https://accounts.activision.com" },
      { label: "Activision Support Center",   url: "https://support.activision.com" },
      { label: "COD Mobile Support Ticket",   url: "https://support.activision.com/cod-mobile" }
    ]
  },
  facebook: {
    title: "Facebook Account Recovery",
    subtitle: "Recover your linked Facebook account to regain COD Mobile access.",
    steps: [
      { step: 1, title: "Go to Facebook's Account Recovery page", url: "https://www.facebook.com/login/identify" },
      { step: 2, title: "Search for your account" },
      { step: 3, title: "Choose a recovery method" },
      { step: 4, title: "Reset your Facebook password" },
      { step: 5, title: "Log in to COD Mobile via Facebook" }
    ],
    officialLinks: [
      { label: "Facebook Account Recovery", url: "https://www.facebook.com/login/identify" },
      { label: "Facebook Help Center",      url: "https://www.facebook.com/help" },
      { label: "Activision Support",        url: "https://support.activision.com" }
    ]
  },
  google: {
    title: "Google Account Recovery",
    subtitle: "Recover your Google account to restore COD Mobile access.",
    steps: [
      { step: 1, title: "Go to Google Account Recovery", url: "https://accounts.google.com/signin/recovery" },
      { step: 2, title: "Enter your Gmail address" },
      { step: 3, title: "Verify your identity" },
      { step: 4, title: "Set a new Google password" },
      { step: 5, title: "Enable 2-Step Verification", url: "https://myaccount.google.com/security" },
      { step: 6, title: "Open COD Mobile and sign in with Google" }
    ],
    officialLinks: [
      { label: "Google Account Recovery", url: "https://accounts.google.com/signin/recovery" },
      { label: "Google Account Help",     url: "https://support.google.com/accounts" },
      { label: "Activision Support",      url: "https://support.activision.com" }
    ]
  },
  apple: {
    title: "Apple ID Recovery",
    subtitle: "Recover your Apple ID to restore COD Mobile access on iOS.",
    steps: [
      { step: 1, title: "Go to Apple's iForgot page", url: "https://iforgot.apple.com" },
      { step: 2, title: "Enter your Apple ID (email)" },
      { step: 3, title: "Choose a reset method" },
      { step: 4, title: "Verify your identity" },
      { step: 5, title: "Reset your Apple ID password" },
      { step: 6, title: "Open COD Mobile and sign in with Apple" }
    ],
    officialLinks: [
      { label: "Apple ID Recovery (iForgot)", url: "https://iforgot.apple.com" },
      { label: "Apple Support",              url: "https://support.apple.com/apple-id" },
      { label: "Activision Support",         url: "https://support.activision.com" }
    ]
  }
};

/* ── API: Health check ── */
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'COD Recovery Helper API is running.' });
});

/**
 * POST /api/guide
 * Body: { platform: 'activision' | 'facebook' | 'google' | 'apple', username?: string }
 * Returns: recovery steps + official links for the given platform
 *
 * DISCLAIMER: No user data is stored or logged. Username is only used
 * for display purposes and never persisted.
 */
app.post('/api/guide', (req, res) => {
  const { platform, username } = req.body;

  // Validate platform
  const validPlatforms = Object.keys(recoveryData);
  if (!platform || !validPlatforms.includes(platform.toLowerCase())) {
    return res.status(400).json({
      error: true,
      message: `Invalid platform. Must be one of: ${validPlatforms.join(', ')}`
    });
  }

  const data = recoveryData[platform.toLowerCase()];

  // Return guide (username is optional, used only for display)
  res.json({
    disclaimer: "We do not access or store user account data. This tool only provides guidance.",
    platform:   platform.toLowerCase(),
    username:   username ? username.substring(0, 64) : null,  // cap length, no storage
    title:      data.title,
    subtitle:   data.subtitle,
    steps:      data.steps,
    officialLinks: data.officialLinks
  });
});

/**
 * GET /api/security-tips
 * Returns general security tips for gaming accounts.
 */
app.get('/api/security-tips', (req, res) => {
  res.json({
    tips: [
      "Never share your password with anyone, even in support chats.",
      "Enable Two-Factor Authentication (2FA) on all linked accounts.",
      "Use a unique, strong password (12+ characters) for each service.",
      "Check haveibeenpwned.com to see if your email was in a data breach.",
      "Only use official Activision support: support.activision.com",
      "Beware of fake 'free COD Points' offers — these are phishing scams.",
      "Log out of shared or public devices after gaming.",
      "Keep your device OS and COD Mobile app updated."
    ]
  });
});

/* ── Catch-all: serve index.html for SPA routing ── */
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

/* ── Start server ── */
app.listen(PORT, () => {
  console.log(`\n⚔  COD Account Recovery Helper`);
  console.log(`🚀  Server running at http://localhost:${PORT}`);
  console.log(`🛡  Disclaimer: No user data is stored or accessed.\n`);
});
