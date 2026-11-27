# Prosper Eagle Shack

A school-store website with a searchable product menu, announcements, services, volunteering, and Firebase-backed staff tools. This is the maintained storefront; EagleShack contains an earlier landing page.

## Preview

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000`. No frontend build is required.

## Use

Browse products on `index.html`, store services on `services.html`, and opportunities on `volunteer.html`. Authorized staff use `login.html` and the administration pages. Dynamic data requires a configured Firebase project and an authorized origin.

## Verified status

The actual storefront rendered locally, including its menu and navigation. Staff authentication, database permissions, registrations, and administrative writes were not tested during this pass. Public page rendering is not proof of production authorization.

Firebase browser configuration is public client configuration. Keep privileged service-account keys out of this repository and enforce access through Firebase rules.

![Actual local preview](docs/local-preview.jpg)

[Detailed project guide](docs/project-guide.md)

## Database rules

[Deployment and role checks](docs/FIREBASE-SETUP.md) use the existing staff identity and preserve public storefront reads. The six rule tests pass in the emulator. Production deployment requires the Firebase project owner.

[Consolidated source and history](docs/consolidation/README.md)
