# Prosper Eagle Shack

A school-store website with a searchable product menu, services, announcements, volunteering opportunities, and Firebase-backed staff tools. This is the maintained Eagle Shack storefront.

![Eagle Shack storefront running locally](docs/local-preview.jpg)

## Preview locally

Requires Git and Python 3. No frontend build or Node.js installation is needed for the storefront.

```sh
git clone https://github.com/TanishC4444/ProsperEagleShack.git
cd ProsperEagleShack
python3 -m http.server 8000 --bind 127.0.0.1
```

Open <http://127.0.0.1:8000>. Browse the menu on `index.html`, services on `services.html`, and opportunities on `volunteer.html`. Stop with Ctrl+C. If port 8000 is busy, use another port and update the URL.

## Staff tools and Firebase

Dynamic announcements, opportunities, and staff actions require Firebase configuration and an authorized origin. Browser Firebase configuration is public client configuration; service-account keys must stay outside source control.

**Production database security is unfinished.** Restrictive rules are committed and six emulator tests passed, but the rules have not been deployed to the live project. Earlier live checks found unauthenticated database access. An authorized project owner must complete [Firebase setup and deployment](docs/FIREBASE-SETUP.md) before relying on staff-only editing.

To check rules locally, install Node.js 22+ and Java 21+, then run:

```sh
npm ci
npm run test:rules
```

Tests use a demo database and synthetic identities. They do not change production rules. Local storefront rendering was checked; staff sign-in and the complete registration/admin flow still need owner verification.

[Detailed project guide](docs/project-guide.md) · [Earlier source and history](docs/consolidation/README.md)

---

[Related projects and research — Tanish Chauhan](https://github.com/TanishC4444/TanishC4444/blob/main/WORK.md)
