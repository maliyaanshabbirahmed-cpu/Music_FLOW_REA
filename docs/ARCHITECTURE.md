# MusicFlow architecture

## Current system

```text
Browser
  |
  v
React + TypeScript + Vite
  |  /api requests (development proxy)
  v
FastAPI application
  |
  +-- GET /api/health
  +-- GET /api/tracks
  |
  v
In-memory demo metadata
```

The frontend currently renders a local demo dataset so the interface can be developed independently. The backend exposes the first API contract but the frontend has not yet been wired to consume it.

## Planned system

- React frontend served over HTTPS.
- FastAPI backend with request validation and structured errors.
- Persistent relational database for users, playlists, likes, and preferences.
- Secure OAuth callback handling for supported third-party integrations.
- Server-side secret storage; never expose client secrets in browser bundles.
- Explicit authorization checks for every user-owned resource.
- Logging without access tokens, passwords, or other secrets.

## Proposed domain entities

- User: application identity and preferences.
- Playlist: owner, title, description, visibility.
- PlaylistItem: playlist, track reference, ordering.
- SavedTrack: user and track reference.
- ExternalAccount: provider, provider subject, encrypted token material, expiry metadata.

No database tables or authentication flows have been implemented yet.

## Audio playback boundary

The prototype's player controls are interface state only. Real audio playback requires a lawful, supported audio source and its playback terms. Spotify playback must be implemented only where official SDK eligibility and current policies permit it. Do not treat a track metadata endpoint as an audio-stream endpoint.
