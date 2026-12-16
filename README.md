# URL Privacy Cleaner

A small, local-first web app that removes tracking parameters from links before you share them.
Paste a URL and the app strips known advertising and analytics parameters such as `utm_*`,
`fbclid`, `gclid`, `msclkid` and `_ga`, while keeping functional parameters like `id` or `page`
so the link still works. You can add your own parameters to remove, or an allowlist of
parameters to always keep. The app also warns you if the link contains sensitive values like
`token`, `password` or `api_key`. Everything runs in your browser — no URL is ever sent to a server.

## Features
- Built-in list of known tracking parameters (Google, Facebook, Instagram, Microsoft, TikTok, LinkedIn, Mailchimp, HubSpot and more)
- Custom removal list and allowlist (allowlist always wins)
- Warnings for sensitive parameters
- Rejects non-http(s) links and URLs with embedded credentials
- Keeps the `#fragment` and duplicate parameters intact
- Automated tests (`tests/tests.html`, or `node verify-logic.js`)

## Tech Stack
HTML5, CSS3, Vanilla JavaScript (native `URL` and `URLSearchParams` APIs)

## How to Run
Open `index.html` in a browser. To run tests: open `tests/tests.html`, or run `node verify-logic.js`.

## Why This Project Is Unique
It is **privacy-first by design**: 100% client-side with zero network calls, and it cleans
smartly rather than blindly — a rule engine with user allowlist control keeps working links
working, and it protects users by flagging leaked secrets in URLs.

## License
MIT
