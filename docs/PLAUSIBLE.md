# Plausible activation — November 29, 2026

Owner supplied pa-Vk_q_dV_t1Fb61_wOumZC.js. Inspection confirmed its Plausible domain is `river-tide.com`. Production configuration uses that domain with explicit public-host allowlists. Preview and development variables remain unset.

The supplied script enables automatic outbound-link, download and form tracking. River Tide instead uses its narrow [Events API](https://plausible.io/docs/events-api) transport to exclude financial query parameters, feedback text and arbitrary properties. No duplicate tracking script is installed.

Events: pageview, demo_started, scenario_completed, setup_completed, feedback_opened, feedback_email_opened. Page paths are allowlisted; unknown paths collapse to `/`. Only tiktok/email/chamber source values survive. No referrer, cookies, replay or persistent identifier is sent. IP/browser metadata still accompanies network requests. DNT/GPC suppress requests. Events deduplicate per page lifetime; UI tab changes are not extra pageviews.

Marketing covers home, How it works and Why River Tide. App covers owner-journey routes; legacy detailed routes are not instrumented. Counts across different hostnames are separate sessions, not a stitched cross-domain funnel.

App production variables: NEXT_PUBLIC_PLAUSIBLE_DOMAIN, NEXT_PUBLIC_ANALYTICS_HOST. Marketing: PLAUSIBLE_DOMAIN, ANALYTICS_HOST. Hosts may be comma-separated; exact matches only. Removing the domain value and rebuilding disables transport.

Dashboard follow-up: create custom-event goals matching names above (pageview is built in), then confirm visits and goal counts. A successful HTTP response is transport evidence, not proof of dashboard attribution; check for x-plausible-dropped response header. No credentials are required in source.
