![A school store catalog, community volunteering, secure administration, inventory, and analytics](https://images.unsplash.com/photo-1778735940467-13355c2019cd?auto=format&fit=crop&w=1800&h=600&q=82)
*Real photography by [Ashutosh Gupta on Unsplash](https://unsplash.com/photos/focused-student-studying-at-a-library-table-with-a-laptop-NASjMHJ9OhI).*

# Prosper Eagle Shack

### A community storefront for merchandise, announcements, volunteering, and realtime administration.

![Frontend](https://img.shields.io/badge/Frontend-HTML_CSS_JS-E34F26?style=flat-square&logo=html5&logoColor=white)
![Firebase](https://img.shields.io/badge/Backend-Firebase-FFCA28?style=flat-square&logo=firebase&logoColor=111)
![Auth](https://img.shields.io/badge/Admin-Authenticated-0F766E?style=flat-square)
![Analytics](https://img.shields.io/badge/Analytics-Event_Tracking-7C3AED?style=flat-square)
![Status](https://img.shields.io/badge/Status-Live_%40_Prosper_HS-2EA44F?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-blue?style=flat-square)

[Purpose](#purpose) · [Experience](#platform-experience) · [Architecture](#architecture) · [Setup](#local-preview) · [Security](#security-model) · [Impact](#impact) · [Roadmap](#future-growth)

---

## Overview

Prosper Eagle Shack is a responsive school-store and community-engagement platform. The public experience presents merchandise, announcements, services, and volunteer opportunities; the administrative experience authenticates staff and manages realtime records. A custom client analytics layer records page views, interactions, section engagement, scroll depth, and conversion events.

## Purpose

Prosper Eagle Shack was built to solve a genuine operational problem at Prosper High School: the school store and its volunteering opportunities had no single, well-designed digital home. Rather than a class exercise or a portfolio-only demo, this was built to be **actually used** — by students browsing merchandise and volunteer opportunities, and by staff managing inventory, announcements, and opportunities in real time.

## Why it stands out

- **Real deployment, real users.** This isn't a mockup — it's live and in active use by real students and staff at Prosper High School.
- **No backend server to maintain.** Firebase Authentication and Realtime Database handle identity and data, so there's no custom API server to host, patch, or scale.
- **Built-in product analytics, no third-party tracker.** Page views, scroll depth, section engagement, and conversions are measured with a custom lightweight layer instead of pulling in an external analytics SDK.
- **Clear separation of public vs. administrative surfaces**, so store visitors and staff never share code paths that could blur security boundaries.

## Platform experience

| Surface                              | Purpose                                                       |
| ------------------------------------- | --------------------------------------------------------------- |
| `index.html`                         | Main storefront and school-store experience                   |
| `services.html`                      | Store offerings and service information                       |
| `volunteer.html`                     | Community opportunity discovery and registration               |
| `login.html`                         | Administrative sign-in                                         |
| `admin.html` / `admindashboard.html` | Authenticated content, opportunity, and inventory operations   |

## Architecture

```mermaid
flowchart LR
    Public["Storefront / services / volunteer UI"] --> JS["Shared JavaScript modules"]
    Admin["Authenticated admin UI"] --> JS
    JS --> Auth["Firebase Authentication"]
    JS <--> DB["Firebase Realtime Database"]
    JS --> Analytics["Custom event analytics"]
    DB --> Public
```

**In plain terms:** students browsing the storefront and staff using the admin dashboard both talk to the same shared JavaScript code, which in turn talks to Firebase. Firebase handles "who's allowed to log in" (Authentication) and "where the actual data lives" (Realtime Database). When staff update inventory or post a new volunteer opportunity through the admin dashboard, that change flows into the database and instantly appears on the public storefront — no page refresh or manual sync required. Meanwhile, every click and scroll on the public side quietly feeds a custom analytics layer so the school can see what's actually getting attention.

## Notable implementation details

- Mobile navigation, scroll behavior, and back-to-top controls
- Realtime announcements and volunteer-opportunity loading
- Opportunity classification, priority, capacity, and date formatting helpers
- Anonymous browser-side user/session identifiers for analytics
- Page-view, interaction, engagement, scroll-depth, and conversion measurement
- Separate authentication and administration modules
- Large custom responsive design system in `styles.css`

## Local preview

```bash
git clone https://github.com/TanishC4444/ProsperEagleShack.git
cd ProsperEagleShack
python -m http.server 8000
```

Visit `http://localhost:8000`. Firebase-backed features require a valid project configuration and authorized origin.

**How to use it, step by step:**
1. **As a student/visitor:** open the storefront, browse merchandise on `index.html`, check `services.html` for store offerings, and register for community opportunities on `volunteer.html`.
2. **As staff/admin:** sign in through `login.html` with an authorized account, then manage inventory, announcements, and volunteer opportunities live through `admindashboard.html` — changes appear on the public site immediately.
3. **To run it locally for development:** clone the repo, serve it with any static file server, and connect it to your own Firebase project configuration.

## Repository map

```
ProsperEagleShack/
├── index.html
├── services.html
├── volunteer.html
├── login.html
├── admin.html
├── admindashboard.html
├── scripts.js          public data + UX + analytics
├── auth.js             authentication
├── admin.js            administrative operations
└── styles.css          responsive visual system
```

## Security model

Firebase client configuration is not a privileged secret, but authorization must be enforced in Firebase Security Rules — not only in JavaScript or hidden pages. Administrative writes should require authenticated, authorized identities. Analytics collection should be documented with an appropriate privacy policy and avoid unnecessary personal data.

## Technical specifications, limits & capabilities

- Static hosting keeps deployment simple while Firebase supplies realtime state.
- Client-only data access creates responsive UX but makes security rules critical.
- Separate public/auth/admin modules improve responsibility boundaries.
- The repository has no build step, tests, or configuration template.
- Very large inline/site assets increase clone and page weight.

## Impact

Prosper Eagle Shack is **live and actively used by real students and staff at Prosper High School** — it's the school's actual digital storefront and volunteer-coordination hub, not a prototype sitting unused. That real-world usage is the strongest signal of the project's value: staff manage live inventory and announcements through it, and students use it to browse merchandise and find volunteering opportunities.

## Future growth

```
Config       Add a documented Firebase configuration template for easier setup by future maintainers
Testing      Introduce basic tests around opportunity/inventory logic
Build step   Add bundling/minification to reduce page weight from large inline assets
Rules audit  Formal review of Firebase Security Rules as the admin surface grows
Mobile app   Explore a lightweight companion app or PWA install prompt for repeat student visitors
```

## Skills demonstrated

Responsive web design · realtime databases · authentication · admin dashboards · event analytics · community-product UX · modular JavaScript · client-side security reasoning

## Resume-ready highlight

> Developed a responsive school-commerce and volunteering platform with Firebase authentication, realtime announcements/opportunities, authenticated administration, inventory-oriented workflows, and custom engagement/conversion analytics — deployed and actively used by students and staff at a public high school.

## License

MIT — see [LICENSE](LICENSE).
