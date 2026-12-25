# MusicFlow REA

An independently implemented, responsive music-player learning project.

## Project goal

Build a polished music application for desktop and mobile browsers, using original code and assets. The project may integrate with Spotify only through supported Spotify Developer Platform APIs and SDKs, subject to current eligibility, user authorization, and platform policies.

This project does not copy Spotify's proprietary source code, private backend, protected assets, or music catalogue.

## Planned stack

- Frontend: React + TypeScript + Vite
- Backend: Python + FastAPI
- Database: SQLite for local development; PostgreSQL when deployment requires it
- Authentication: secure application-owned sessions
- Integrations: Spotify OAuth / Web API where permitted
- Testing: frontend component tests, backend API tests, and browser-based end-to-end checks

## Planned milestones

1. Requirements, API-policy review, and interface research using permitted references.
2. Responsive application shell and navigation.
3. Search, browse, library, album, artist, and playlist views.
4. Application backend, persistence, and authentication.
5. Spotify account connection and permitted API features.
6. Playback integration where the user's Spotify account and current Spotify product rules allow it.
7. Accessibility, responsive, security, and regression testing.
8. Deployment and setup documentation.

## Important integration notes

Spotify API access and playback capabilities vary by account type, app mode, geography, and current Spotify developer policies. No feature will be represented as available until it has been verified against the current official documentation and tested with an authorized account.

## Development status

Initial repository setup. Implementation has not started.
