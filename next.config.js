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
      // GSC cleanup 2026-12-10 (Faizan approved): old service/page slugs
      // from the Search Console not-indexed buckets, each verified 404 live
      // on 2026-12-10 and sent to its closest live page (destinations also
      // verified 200 live). Candidates that turned out to be live pages
      // (ui-ux-design, social-media-management, sales-marketing-automation,
      // website-maintenance, performance-creative, privacy-policy,
      // work/skyphonez, work/technoor, work/vitastrong) were left alone.
      { source: "/services/landing-pages", destination: "/services/landing-page-design", permanent: true },
      { source: "/services/lead-generation-funnels", destination: "/services/lead-generation", permanent: true },
      { source: "/services/branding", destination: "/services/branding-identity", permanent: true },
      { source: "/services/ui-ux", destination: "/services/ui-ux-design", permanent: true },
      { source: "/services/web-design", destination: "/services/website-design-development", permanent: true },
      { source: "/services/paid-social-ads", destination: "/services/paid-social-advertising", permanent: true },
      { source: "/services/paid-social", destination: "/services/paid-social-advertising", permanent: true },
      { source: "/services/social-media", destination: "/services/social-media-management", permanent: true },
      { source: "/services/conversion-rate-optimization", destination: "/services/conversion-rate-optimisation", permanent: true },
      { source: "/services/analytics-tracking", destination: "/services/analytics-attribution", permanent: true },
      { source: "/services/analytics", destination: "/services/analytics-attribution", permanent: true },
      { source: "/services/crm-setup", destination: "/services/crm-implementation", permanent: true },
      { source: "/services/crm-automation", destination: "/services/crm-implementation", permanent: true },
      { source: "/services/wordpress-development", destination: "/services/wordpress-cms-development", permanent: true },
      { source: "/services/wordpress", destination: "/services/wordpress-cms-development", permanent: true },
      { source: "/services/shopify-development", destination: "/services/shopify-ecommerce-development", permanent: true },
      { source: "/services/shopify", destination: "/services/shopify-ecommerce-development", permanent: true },
      { source: "/services/ai-search-optimization", destination: "/services/ai-search-visibility", permanent: true },
      { source: "/services/seo", destination: "/services/seo-local-seo", permanent: true },
      { source: "/services/email-marketing", destination: "/services/email-lifecycle-marketing", permanent: true },
      { source: "/services/google-ads", destination: "/services/google-ads-ppc", permanent: true },
      { source: "/services/video-editing", destination: "/services/video-editing-motion-graphics", permanent: true },
      { source: "/about", destination: "/", permanent: true },
      { source: "/pricing", destination: "/contact", permanent: true },
      { source: "/portfolio", destination: "/work", permanent: true },
      { source: "/blog", destination: "/", permanent: true },
      { source: "/industries/saas", destination: "/industries", permanent: true },
      { source: "/terms-conditions", destination: "/terms", permanent: true },
      { source: "/work/prana-foundation", destination: "/work", permanent: true },
      { source: "/work/glamping", destination: "/work", permanent: true },
      { source: "/work/bali-babes", destination: "/work", permanent: true },
      { source: "/work/keystone", destination: "/work", permanent: true },
      { source: "/work/ember-london", destination: "/work", permanent: true },
      { source: "/work/mawa-design", destination: "/work/mawa-group", permanent: true },
      { source: "/work/wise-australia", destination: "/work/wise-market-australia", permanent: true },
      { source: "/work/wise-pakistan", destination: "/work/wise-market-pakistan", permanent: true },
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
