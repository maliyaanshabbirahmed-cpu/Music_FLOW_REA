# MusicFlow API

FastAPI service for MusicFlow.

## Run locally

From the repository root:

```bash
python -m venv .venv
# Windows:
.venv\Scripts\activate
# macOS/Linux:
source .venv/bin/activate
pip install -r backend/requirements.txt
uvicorn backend.app.main:app --reload --port 8000
```

Health check: http://127.0.0.1:8000/api/health

Interactive API docs: http://127.0.0.1:8000/docs

The current catalogue is demonstration metadata. It does not provide copyrighted audio streams.
