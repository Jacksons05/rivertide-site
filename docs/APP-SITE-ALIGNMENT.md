# App and website alignment — November 28, 2026

The marketing homepage now follows the approved owner journey: monochrome ocean hero, opaque forecast panel, Public Sans at 16/32px, and matching controls. Supporting marketing pages remain available with a matching shell.

The website carries supported purchase amounts and dates into the app sample. Unsupported website values open the default sample with an explicit explanation. Existing input ranges and forecast math are unchanged. Sample links never overwrite saved personal plans. The app links back to the website and supporting pages.

Mobile uses natural scrolling with result → chart → timing → amount. This intentionally replaces the old first-viewport-fit assertion; controls remain readable rather than compressed.

Verification: 54 unit tests and 38 paired desktop/mobile browser tests passed; standalone marketing checks pass. Next build, lint (four existing warnings), and shared CSS/font/logo checks pass. Screenshot review covers desktop/mobile marketing. Physical-device and screen-reader checks remain outstanding.

Cloud-sync planning is separate and does not ship in this release. Deployment status must be checked against the final Git commit.
