# MusicFlow

**An independent, responsive music discovery and listening interface.**

MusicFlow is a personal full-stack project exploring the structure and user experience of modern music applications. It uses original code and design. It is not affiliated with Spotify.

## Current implementation

- Responsive React + TypeScript + Vite interface.
- Navigation shell for Home, Discover, Radio, and Library.
- Search across the local demo track list.
- Category filters for Electronic, Chill, and Indie.
- Like/unlike interactions and selected-track state.
- Player controls as a UI prototype only.
- Frontend catalogue fetch from FastAPI, with local fallback data.
- FastAPI health and six-track demo catalogue endpoints.
- REA workflow, architecture, and status documentation.

**Important:** The current player does not stream audio. The demo catalogue contains metadata only.

## Repository layout

```text
Music_FLOW_REA/
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   └── main.py
│   ├── requirements.txt
│   └── README.md
├── docs/
│   ├── ARCHITECTURE.md
│   ├── PROJECT_STATUS.md
│   └── REA_WORKFLOW.md
├── frontend/
│   ├── src/
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── styles.css
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   └── README.md
├── .env.example
└── .gitignore
```

## Run the frontend

Requires Node.js 20 or newer.

```bash
cd frontend
npm install
npm run dev
```

Open the local Vite address printed in the terminal (normally http://localhost:5173).

## Run the backend

Requires Python 3.10 or newer.

```bash
python -m venv .venv
# Windows PowerShell:
.venv\Scripts\Activate.ps1
# macOS/Linux:
source .venv/bin/activate
pip install -r backend/requirements.txt
uvicorn backend.app.main:app --reload --port 8000
```

API health: http://127.0.0.1:8000/api/health  
Demo tracks: http://127.0.0.1:8000/api/tracks  
Interactive API docs: http://127.0.0.1:8000/docs

## Technology

| Layer | Technology |
|---|---|
| Frontend | React, TypeScript, Vite |
| Styling | CSS |
| Backend | Python, FastAPI, Pydantic |
| Initial data | In-memory demonstration catalogue |
| Planned persistence | SQLite for development, PostgreSQL for deployment |

## REA tool review

The requested [webEmbedding repository](https://github.com/jongko54/webEmbedding) has been reviewed at the README, package metadata, and license level.

- It is an MIT-licensed browser capture and page-reconstruction tool.
- Its documented workflow uses Node.js 20+, Python 3.9+, Chrome/Chromium, and Playwright-based browser capture.
- It can capture rendered HTML, CSS, screenshots, assets, and responsive states.
- Its own documentation warns that it does not reproduce the original page JavaScript or server behavior such as search, payments, and live data.
- Full capture and local file output run on the user's local machine. The hosted MCP endpoint is limited to read-only URL inspection/classification.

**It has been reviewed, not installed or executed in this environment.** We will use its permitted observation and verification workflow only where appropriate. We will not use it to copy Spotify's proprietary source, protected assets, private APIs, restricted content, or backend.

See [REA workflow](docs/REA_WORKFLOW.md).

## Spotify integration

Spotify features are not enabled yet. Any future integration must use current official Spotify APIs/SDKs and comply with developer terms, account eligibility, authorization, and playback restrictions. Spotify metadata access does not grant rights to stream music.

Never commit API secrets. Use a hosting provider's secret manager for server-side credentials.

## Development status

**Milestone 1 — Foundation:** initial UI and API scaffold committed.  
**Next:** run the new GitHub Actions checks, execute webEmbedding capture on a local machine, and add persistence, authentication, playlists, and lawful real playback. REA capture writes artifacts to a local output directory and has not yet been executed.
