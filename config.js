const config = {
  // ============================================
  // rp Roxy (Rose Park Proxy) Configuration
  // ============================================

  // Authentication
  // Set challenge to true to require a password.
  // Change the username/password below to whatever you want.
  challenge: true,
  users: {
    // Format: username: "password"
    // You can add multiple users.
    roxy: "changeme",
    // Example extra user:
    // titan: "anotherpassword",
  },

  // Blocked Domains
  // Block access to specified domains and their subdomains.
  // Use hostnames only, without protocols or paths.
  blockedSites: [
    "googletagmanager.com",
    "amazon-adsystem.com",
    "doubleclick.net",
    "analytics.google.com",
  ],

  // DNS Filtering
  // Configure DNS-based content filtering and privacy protection.
  filtering: {
    enabled: false,
    cloudflareFamilies: true, // Block malware and adult content.
    adblock: true,
    blockTrackers: true,
  },

  // Caching
  // When enabled, built images, scripts and styles are cached by the browser until a new build changes them
  cache: {
    enabled: true,
  },

  // Masqr (Advanced Cloaking)
  // Restrict access using decoy pages and typed trigger phrases.
  // Leave disabled for now — we can turn this on later if needed.
  masqr: {
    enabled: false,
    decoy: "/default/",
    trigger: "james123", // Shared phrase. Enter it anywhere on the decoy page to unlock.
    searchTrigger: "interstellar", // Search-box phrase, separate from the typed trigger.
    cloaks: {
      default: { trigger: null },
      nginx: { trigger: null },
      "apache2-ubuntu": { trigger: null },
      "vercel-paused": { trigger: null },
      "vercel-404": { trigger: null },
      "firebase-hosting": { trigger: null },
      "cloudflare-workers": { trigger: null },
      "cloudflare-timeout": { trigger: null },
      "cloudflare-ratelimit": { trigger: null },
      netlify: { trigger: null },
    },
    secureCookie: true,
    sessionDays: 30,
    decoyOnly: false,

    sites: [
      { name: "example1", tlds: ["org", "com", "net"], searchTrigger: "example1" },
      { name: "interstellar", tlds: ["com", "net", "xyz"], searchTrigger: "interstellar2" },
    ],
  },
};

export default config;
