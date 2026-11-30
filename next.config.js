/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Redirects for URLs users are actually hitting that would otherwise 404.
  // /services/bGFuZGluZy is base64 for "landing" — a bad/encoded link that
  // real visitors are landing on. The real service page is
  // /services/landing-page-design. A 301 sends them (and search engines)
  // to the right page instead of the 404.
  //
  // /services/video-and-animation (added 2026-11-23): no service uses this
  // slug — the video service is /services/video-editing-motion-graphics.
  // Visitors typing the shorter name got a 404; this sends them to the
  // real page instead.
  //
  // NOTE: the .ca → .com redirect is deliberately NOT in this file.
  // Faizan deferred it 2026-11-23 ("Not yet") until the .ca DNS is fixed
  // at GoDaddy — see MEMORY.md. Do not re-add it until then.
  async redirects() {
    return [
      {
        source: "/services/video-and-animation",
        destination: "/services/video-editing-motion-graphics",
        permanent: true,
      },
      {
        source: "/services/bGFuZGluZy",
        destination: "/services/landing-page-design",
        permanent: true,
      },
      {
        source: "/services/d2Vic2l0ZS",
        destination: "/services/website-design-development",
        permanent: true,
      },
      // Old (mostly WordPress-era) URLs still in Google's index as 404s —
      // Search Console "Not found (404)" report, 28 URLs read 2026-11-30.
      // Each is sent to its closest live equivalent. Skipped on purpose:
      // meet.digitalfalconz.com/_preview/ (HighLevel host, not this app)
      // and /wp-includes/js/wp-emoji-release.min.js (a WP asset file —
      // a plain 404 is correct for it).
      { source: "/lead-generation", destination: "/services/lead-generation", permanent: true },
      { source: "/services/crm-integration", destination: "/services/crm-implementation", permanent: true },
      { source: "/services/funnels", destination: "/services/landing-page-design", permanent: true },
      { source: "/funnels", destination: "/services/landing-page-design", permanent: true },
      { source: "/web-development", destination: "/services/website-design-development", permanent: true },
      { source: "/insights", destination: "/", permanent: true },
      { source: "/cro", destination: "/services/conversion-rate-optimisation", permanent: true },
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/harnessing-ai-for-growth-the-digital-falconz-approach", destination: "/services/ai-workflow-automation", permanent: true },
      { source: "/ai-automation", destination: "/services/ai-workflow-automation", permanent: true },
      { source: "/Home", destination: "/", permanent: true },
      { source: "/book-a-strategy-call", destination: "/meet", permanent: true },
      { source: "/services/ai-agents", destination: "/services/ai-chatbots", permanent: true },
      { source: "/case-studies", destination: "/work", permanent: true },
      { source: "/services/web-development", destination: "/services/website-design-development", permanent: true },
      { source: "/services/cro", destination: "/services/conversion-rate-optimisation", permanent: true },
      { source: "/book-strategy-call", destination: "/meet", permanent: true },
      { source: "/unleashing-the-power-of-ai-for-business-growth", destination: "/services/ai-workflow-automation", permanent: true },
      { source: "/home", destination: "/", permanent: true },
      { source: "/services/ai-automation", destination: "/services/ai-workflow-automation", permanent: true },
      { source: "/performance-marketing", destination: "/services/performance-marketing", permanent: true },
      { source: "/crm", destination: "/services/crm-implementation", permanent: true },
      { source: "/portfolio.html", destination: "/work", permanent: true },
      { source: "/contact.html", destination: "/contact", permanent: true },
    ];
  },
  images: {
    // Templates use real photography hotlinked from Unsplash (verified live
    // URLs). Only images.unsplash.com is allowed, so no other remote host
    // can be pulled in through next/image.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/photo-**",
      },
    ],
  },
};
module.exports = nextConfig;
