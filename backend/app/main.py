from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(
    title="MusicFlow API",
    description="Backend API for the independent MusicFlow application.",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "DELETE"],
    allow_headers=["*"],
)


class Track(BaseModel):
    id: int
    title: str
    artist: str
    album: str
    duration: str
    category: str


DEMO_TRACKS = [
    Track(id=1, title="Midnight City", artist="M83", album="Hurry Up, We're Dreaming", duration="4:03", category="Electronic"),
    Track(id=2, title="Sunset Lover", artist="Petit Biscuit", album="Presence", duration="3:57", category="Chill"),
    Track(id=3, title="The Less I Know The Better", artist="Tame Impala", album="Currents", duration="3:36", category="Indie"),
]


@app.get("/api/health")
async def health():
    return {"status": "ok", "service": "musicflow-api", "version": "0.1.0"}


@app.get("/api/tracks", response_model=list[Track])
async def get_tracks():
    """Return the small, original demo catalogue used during UI development."""
    return DEMO_TRACKS
