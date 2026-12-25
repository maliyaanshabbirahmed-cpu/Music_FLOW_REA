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

The frontend starts with a local demo fallback, requests the demo catalogue from the FastAPI endpoint, and replaces the fallback when the API responds successfully. The backend currently returns an in-memory demo catalogue.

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
