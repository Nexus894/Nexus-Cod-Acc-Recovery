/**
 * COD Account Recovery Helper - app.js
 * All logic is client-side. No user data is stored or transmitted.
 */

/* ===== STATE ===== */
let selectedPlatform = null;

/* ===== RECOVERY DATA ===== */
const recoveryData = {
  activision: {
    title: "Activision Account Recovery",
    subtitle: "Follow these official steps to reset your Activision credentials.",
    icon: "🎮",
    steps: [
      {
        title: "Go to the Activision Account Portal",
        desc: "Open your browser and navigate to the official Activision account page.",
        link: { label: "accounts.activision.com ↗", url: "https://accounts.activision.com" }
      },
      {
        title: "Click \"Forgot Password\"",
        desc: "On the login screen, click the 'Forgot Password' link below the password field."
      },
      {
        title: "Enter your registered email address",
        desc: "Type the email linked to your Activision account. Check all emails you may have used."
      },
      {
        title: "Check your inbox for the reset email",
        desc: "Look for an email from noreply@activision.com. Check your spam/junk folder too."
      },
      {
        title: "Click the reset link and set a new password",
        desc: "The link expires in 60 minutes. Create a strong password (12+ characters, mixed symbols)."
      },
      {
        title: "Log in to COD Mobile",
        desc: "Open the game and select 'Activision' as your sign-in method using your new credentials."
      },
      {
        title: "Enable 2FA immediately",
        desc: "Go to Account Settings → Security → Two-Factor Authentication and enable it.",
        link: { label: "Enable 2FA ↗", url: "https://s.activision.com/activision/profile" }
      }
    ],
    officialLinks: [
      { label: "Activision Account Login", url: "https://accounts.activision.com", icon: "🔑" },
      { label: "Activision Support Center", url: "https://support.activision.com", icon: "🎖" },
      { label: "Submit a Support Ticket", url: "https://support.activision.com/cod-mobile", icon: "📋" },
      { label: "COD Mobile Official Site", url: "https://www.callofduty.com/mobile", icon: "📱" }
    ],
    altPlatforms: ["facebook", "google", "apple"]
  },

  facebook: {
    title: "Facebook Account Recovery",
    subtitle: "Recover your linked Facebook account to regain access to COD Mobile.",
    icon: "📘",
    steps: [
      {
        title: "Go to Facebook's Account Recovery page",
        desc: "Navigate to the official Facebook recovery portal.",
        link: { label: "facebook.com/login/identify ↗", url: "https://www.facebook.com/login/identify" }
      },
      {
        title: "Search for your account",
        desc: "Enter your name, email, mobile number, or username associated with your Facebook account."
      },
      {
        title: "Choose a recovery method",
        desc: "Facebook will offer options: reset via email, SMS, trusted contacts, or identity verification."
      },
      {
        title: "Follow the on-screen recovery steps",
        desc: "Complete the identity check as requested. This may take a few minutes."
      },
      {
        title: "Reset your Facebook password",
        desc: "Set a new, unique password. Avoid reusing old passwords."
      },
      {
        title: "Log in to COD Mobile via Facebook",
        desc: "Open the game, select 'Facebook' as your login method, and authenticate."
      },
      {
        title: "Check your COD account is intact",
        desc: "Verify your progress, CP balance, and linked Activision ID are still present."
      }
    ],
    officialLinks: [
      { label: "Facebook Account Recovery", url: "https://www.facebook.com/login/identify", icon: "🔑" },
      { label: "Facebook Help Center", url: "https://www.facebook.com/help", icon: "📖" },
      { label: "Activision Support", url: "https://support.activision.com", icon: "🎖" },
      { label: "COD Mobile Site", url: "https://www.callofduty.com/mobile", icon: "📱" }
    ],
    altPlatforms: ["activision", "google", "apple"]
  },

  google: {
    title: "Google Account Recovery",
    subtitle: "Recover your Google account to restore access to your COD Mobile progress.",
    icon: "🔵",
    steps: [
      {
        title: "Go to Google Account Recovery",
        desc: "Visit Google's official account recovery page.",
        link: { label: "accounts.google.com/signin/recovery ↗", url: "https://accounts.google.com/signin/recovery" }
      },
      {
        title: "Enter your Gmail address",
        desc: "Type the Google email address you used to sign in to COD Mobile."
      },
      {
        title: "Verify your identity",
        desc: "Google will ask you to verify via a phone number, backup email, or security questions."
      },
      {
        title: "Set a new Google password",
        desc: "Create a strong password and save it securely using a password manager."
      },
      {
        title: "Enable 2-Step Verification on Google",
        desc: "Go to myaccount.google.com → Security → 2-Step Verification.",
        link: { label: "Enable Google 2SV ↗", url: "https://myaccount.google.com/security" }
      },
      {
        title: "Open COD Mobile and sign in with Google",
        desc: "Select 'Google' as your login method and complete the OAuth flow."
      },
      {
        title: "Check your game progress",
        desc: "Confirm your account data, Battle Pass, and Operator skins are intact."
      }
    ],
    officialLinks: [
      { label: "Google Account Recovery", url: "https://accounts.google.com/signin/recovery", icon: "🔑" },
      { label: "Google Account Help", url: "https://support.google.com/accounts", icon: "📖" },
      { label: "Activision Support", url: "https://support.activision.com", icon: "🎖" },
      { label: "COD Mobile Site", url: "https://www.callofduty.com/mobile", icon: "📱" }
    ],
    altPlatforms: ["activision", "facebook", "apple"]
  },

  apple: {
    title: "Apple ID Recovery",
    subtitle: "Recover your Apple ID to restore your COD Mobile account access.",
    icon: "🍎",
    steps: [
      {
        title: "Go to Apple's iForgot page",
        desc: "Visit Apple's official account recovery portal.",
        link: { label: "iforgot.apple.com ↗", url: "https://iforgot.apple.com" }
      },
      {
        title: "Enter your Apple ID (email address)",
        desc: "Type the Apple ID email you used to sign in to COD Mobile on iOS."
      },
      {
        title: "Choose a reset method",
        desc: "Apple offers recovery via: trusted device, phone number, or recovery key (if set up)."
      },
      {
        title: "Verify your identity",
        desc: "Follow the prompts. If you have another Apple device, use it to approve the request quickly."
      },
      {
        title: "Reset your Apple ID password",
        desc: "Create a new strong password. Use Face ID / Touch ID going forward for security."
      },
      {
        title: "Open COD Mobile and sign in with Apple",
        desc: "Select 'Sign in with Apple' and authenticate using your Apple ID."
      },
      {
        title: "Verify your game data",
        desc: "Confirm your rank, loadouts, and in-game purchases are fully restored."
      }
    ],
    officialLinks: [
      { label: "Apple ID Recovery (iForgot)", url: "https://iforgot.apple.com", icon: "🔑" },
      { label: "Apple Support", url: "https://support.apple.com/apple-id", icon: "📖" },
      { label: "Activision Support", url: "https://support.activision.com", icon: "🎖" },
      { label: "COD Mobile Site", url: "https://www.callofduty.com/mobile", icon: "📱" }
    ],
    altPlatforms: ["activision", "facebook", "google"]
  }
};

/* Platform display metadata */
const platformMeta = {
  activision: { icon: "🎮", label: "Activision" },
  facebook:   { icon: "📘", label: "Facebook" },
  google:     { icon: "🔵", label: "Google" },
  apple:      { icon: "🍎", label: "Apple" }
};

/* ===== PAGE NAVIGATION ===== */
function showPage(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(`page-${page}`).classList.add('active');

  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
  const navLinks = { home: 0, guide: 1, security: 2 };
  document.querySelectorAll('.nav-link')[navLinks[page]]?.classList.add('active');

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ===== PLATFORM SELECTION ===== */
function selectPlatform(el) {
  document.querySelectorAll('.platform-card').forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');
  selectedPlatform = el.dataset.platform;
  document.getElementById('platform-error').classList.add('hidden');
}

/* ===== GENERATE GUIDE ===== */
function generateGuide() {
  let valid = true;

  // Validate platform
  if (!selectedPlatform) {
    document.getElementById('platform-error').classList.remove('hidden');
    valid = false;
  }

  if (!valid) return;

  // Switch to guide page and show loading
  showPage('guide');
  document.getElementById('loading-state').classList.remove('hidden');
  document.getElementById('guide-content').classList.add('hidden');

  // Simulate async guide generation (like a real API call)
  setTimeout(() => {
    renderGuide(selectedPlatform);
    document.getElementById('loading-state').classList.add('hidden');
    document.getElementById('guide-content').classList.remove('hidden');
  }, 1800);
}

/* ===== RENDER GUIDE ===== */
function renderGuide(platform) {
  const data = recoveryData[platform];
  const username = document.getElementById('username').value.trim();

  // Title + subtitle
  document.getElementById('guide-title').innerHTML =
    `${data.icon} ${data.title}${username ? ` <span style="color:var(--accent);font-size:1.4rem">for ${escHtml(username)}</span>` : ''}`;
  document.getElementById('guide-subtitle').textContent = data.subtitle;

  // Steps
  const stepsEl = document.getElementById('steps-container');
  stepsEl.innerHTML = data.steps.map((step, i) => `
    <div class="step-card" style="animation-delay: ${i * 0.07}s">
      <div class="step-number">${i + 1}</div>
      <div class="step-body">
        <div class="step-title">${step.title}</div>
        <div class="step-desc">${step.desc}</div>
        ${step.link ? `<a class="step-link" href="${step.link.url}" target="_blank" rel="noopener noreferrer">${step.link.label}</a>` : ''}
      </div>
    </div>
  `).join('');

  // Official links
  const linksEl = document.getElementById('official-links');
  linksEl.innerHTML = data.officialLinks.map(link => `
    <a class="link-card" href="${link.url}" target="_blank" rel="noopener noreferrer">
      <span class="link-icon">${link.icon}</span>
      <span>${link.label}</span>
    </a>
  `).join('');

  // Alt platforms
  const altEl = document.getElementById('alt-platforms');
  altEl.innerHTML = data.altPlatforms.map(p => `
    <div class="alt-chip" onclick="switchPlatform('${p}')">
      ${platformMeta[p].icon} Try ${platformMeta[p].label}
    </div>
  `).join('');
}

/* ===== SWITCH PLATFORM FROM GUIDE ===== */
function switchPlatform(platform) {
  selectedPlatform = platform;

  // Update selection visually on home page too
  document.querySelectorAll('.platform-card').forEach(c => {
    c.classList.toggle('selected', c.dataset.platform === platform);
  });

  // Regenerate guide with loading
  document.getElementById('loading-state').classList.remove('hidden');
  document.getElementById('guide-content').classList.add('hidden');

  setTimeout(() => {
    renderGuide(platform);
    document.getElementById('loading-state').classList.add('hidden');
    document.getElementById('guide-content').classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, 1200);
}

/* ===== UTILITY ===== */
function escHtml(str) {
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

/* ===== NAV LINK BINDINGS ===== */
document.querySelectorAll('.nav-link').forEach((link, i) => {
  const pages = ['home','guide','security'];
  link.addEventListener('click', (e) => {
    e.preventDefault();
    showPage(pages[i]);
  });
});
