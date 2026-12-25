import { useEffect, useMemo, useState } from "react";
import {
  AudioLines, Search, Home, Library, Plus, Heart, ChevronLeft,
  ChevronRight, Play, Pause, SkipBack, SkipForward, Shuffle,
  Repeat, Volume2, ListMusic, MoreHorizontal, Clock3, Menu,
  Radio, Compass, Music2
} from "lucide-react";

type Track = {
  id: number;
  title: string;
  artist: string;
  album: string;
  duration: string;
  color: string;
  category: string;
};

const tracks: Track[] = [
  { id: 1, title: "Midnight City", artist: "M83", album: "Hurry Up, We're Dreaming", duration: "4:03", color: "art-violet", category: "Electronic" },
  { id: 2, title: "Sunset Lover", artist: "Petit Biscuit", album: "Presence", duration: "3:57", color: "art-orange", category: "Chill" },
  { id: 3, title: "The Less I Know The Better", artist: "Tame Impala", album: "Currents", duration: "3:36", color: "art-pink", category: "Indie" },
  { id: 4, title: "A Moment Apart", artist: "ODESZA", album: "A Moment Apart", duration: "3:54", color: "art-blue", category: "Electronic" },
  { id: 5, title: "Weightless", artist: "Arlo Parks", album: "Collapsed in Sunbeams", duration: "3:12", color: "art-green", category: "Indie" },
  { id: 6, title: "Intro", artist: "The xx", album: "xx", duration: "2:07", color: "art-slate", category: "Chill" }
];

const mixes = [
  { title: "Late Night Focus", subtitle: "Quiet sounds for deep work", color: "art-violet", icon: "✦" },
  { title: "Electronic Pulse", subtitle: "Fresh electronic discoveries", color: "art-blue", icon: "◉" },
  { title: "Indie Horizons", subtitle: "A little outside the ordinary", color: "art-orange", icon: "↗" },
  { title: "Slow Mornings", subtitle: "Take the day at your pace", color: "art-green", icon: "☼" }
];

function Artwork({ color, label }: { color: string; label: string }) {
  return <div className={`artwork ${color}`} aria-label={label}><span>{label.slice(0, 1)}</span><i /></div>;
}

export default function App() {
  const [activeNav, setActiveNav] = useState("Home");
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const [catalogue, setCatalogue] = useState<Track[]>(tracks);
  const [current, setCurrent] = useState<Track>(tracks[0]);
  const [playing, setPlaying] = useState(false);
  const [liked, setLiked] = useState<number[]>([2, 5]);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/tracks")
      .then((response) => { if (!response.ok) throw new Error("API unavailable"); return response.json(); })
      .then((items: Track[]) => {
        if (!cancelled && Array.isArray(items) && items.length) {
          setCatalogue(items);
          setCurrent((selected) => items.find((item) => item.id === selected.id) ?? items[0]);
        }
      })
      .catch(() => { /* Keep the local demo catalogue if the API is offline. */ });
    return () => { cancelled = true; };
  }, []);

  const visibleTracks = useMemo(() => catalogue.filter((track) => {
    const matchesQuery = `${track.title} ${track.artist} ${track.album}`.toLowerCase().includes(query.toLowerCase());
    const matchesFilter = filter === "All" || track.category === filter;
    return matchesQuery && matchesFilter;
  }), [query, filter]);

  const playTrack = (track: Track) => {
    if (current.id === track.id) setPlaying(!playing);
    else { setCurrent(track); setPlaying(true); }
  };

  const toggleLike = (id: number) => setLiked((items) =>
    items.includes(id) ? items.filter((item) => item !== id) : [...items, id]
  );

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileMenu ? "sidebar-open" : ""}`}>
        <div className="brand"><div className="brand-mark"><AudioLines size={21} /></div><span>musicflow</span></div>
        <nav className="primary-nav" aria-label="Main navigation">
          {[{ name: "Home", icon: Home }, { name: "Discover", icon: Compass }, { name: "Radio", icon: Radio }].map(({ name, icon: Icon }) =>
            <button key={name} className={activeNav === name ? "nav-link active" : "nav-link"} onClick={() => { setActiveNav(name); setMobileMenu(false); }}>
              <Icon size={19} /><span>{name}</span>
            </button>
          )}
        </nav>
        <div className="sidebar-section">
          <div className="section-label">YOUR LIBRARY</div>
          <button className="nav-link" onClick={() => setActiveNav("Your Library")}><Library size={19} /><span>Your Library</span></button>
          <button className="nav-link" onClick={() => setActiveNav("Liked Songs")}><Heart size={19} /><span>Liked Songs</span><span className="nav-count">{liked.length}</span></button>
        </div>
        <div className="sidebar-section playlist-section">
          <div className="section-heading"><span className="section-label">PLAYLISTS</span><button className="icon-button small" aria-label="Create playlist"><Plus size={17} /></button></div>
          {["Daily Rotation", "Focus Mode", "After Hours", "Weekend Drive"].map((name) =>
            <button className="playlist-link" key={name} onClick={() => setActiveNav(name)}>{name}</button>
          )}
        </div>
        <div className="sidebar-bottom"><div className="profile-avatar">A</div><div><strong>Guest listener</strong><span>Local preview</span></div><MoreHorizontal size={19} /></div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button className="icon-button mobile-menu" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Open menu"><Menu size={20} /></button>
            <button className="icon-button history-button" aria-label="Go back"><ChevronLeft size={20} /></button>
            <button className="icon-button history-button" aria-label="Go forward"><ChevronRight size={20} /></button>
            <div className="search-box"><Search size={18} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="What do you want to listen to?" aria-label="Search music" />{query && <button onClick={() => setQuery("")}>Clear</button>}</div>
          </div>
          <div className="topbar-actions"><span className="preview-pill"><span /> Preview mode</span><button className="avatar-button">A</button></div>
        </header>

        <div className="content-scroll">
          <section className="welcome-row">
            <div><p className="eyebrow">YOUR SOUND, YOUR SPACE</p><h1>{activeNav === "Home" ? "Good evening." : activeNav}</h1><p className="muted">A space for the music that moves you.</p></div>
            <div className="welcome-note"><AudioLines size={20} /><span>Made for listening</span></div>
          </section>

          <section className="quick-grid" aria-label="Featured mixes">
            {mixes.map((mix, index) =>
              <button className="quick-card" key={mix.title} onClick={() => { setFilter(index === 1 ? "Electronic" : index === 2 ? "Indie" : "All"); setQuery(""); }}>
                <Artwork color={mix.color} label={mix.icon} /><span className="quick-title">{mix.title}</span><span className="quick-play"><Play size={17} fill="currentColor" /></span>
              </button>
            )}
          </section>

          <section className="section-block">
            <div className="section-heading main-heading"><div><p className="eyebrow">CURATED FOR YOU</p><h2>Made for your moments</h2></div><button className="text-button" onClick={() => setActiveNav("Discover")}>Explore all <ChevronRight size={15} /></button></div>
            <div className="mix-grid">
              {mixes.map((mix) => <button className="mix-card" key={mix.title} onClick={() => { setFilter(mix.title.includes("Electronic") ? "Electronic" : mix.title.includes("Indie") ? "Indie" : "All"); setQuery(""); }}>
                <div className="mix-art-wrap"><Artwork color={mix.color} label={mix.icon} /><span className="mix-play"><Play size={18} fill="currentColor" /></span></div>
                <strong>{mix.title}</strong><span>{mix.subtitle}</span>
              </button>)}
            </div>
          </section>

          <section className="section-block track-section">
            <div className="section-heading main-heading"><div><p className="eyebrow">THE GOOD STUFF</p><h2>Popular right now</h2></div><div className="filters">{["All", "Electronic", "Chill", "Indie"].map((item) => <button key={item} className={filter === item ? "filter active-filter" : "filter"} onClick={() => setFilter(item)}>{item}</button>)}</div></div>
            <div className="track-table">
              <div className="track-head"><span>#</span><span>Title</span><span>Album</span><span><Clock3 size={15} /></span></div>
              {visibleTracks.map((track, index) => <div className={current.id === track.id ? "track-row selected" : "track-row"} key={track.id}>
                <button className="track-number" onClick={() => playTrack(track)}>{current.id === track.id && playing ? <AudioLines size={16} /> : <><span className="number">{index + 1}</span><Play className="row-play" size={15} fill="currentColor" /></>}</button>
                <button className="track-title-cell" onClick={() => playTrack(track)}><Artwork color={track.color} label={track.title} /><span><strong>{track.title}</strong><small>{track.artist}</small></span></button>
                <span className="album-cell">{track.album}</span>
                <div className="track-actions"><button className={liked.includes(track.id) ? "like-button liked" : "like-button"} onClick={() => toggleLike(track.id)} aria-label="Like song"><Heart size={16} fill={liked.includes(track.id) ? "currentColor" : "none"} /></button><span>{track.duration}</span></div>
              </div>)}
              {visibleTracks.length === 0 && <div className="empty-state">No tracks match that search. Try another title or artist.</div>}
            </div>
          </section>
          <footer className="page-footer"><span>MusicFlow</span><span>Independent project · Demo catalogue · Not affiliated with Spotify</span></footer>
        </div>
      </main>

      <footer className="player-bar">
        <div className="now-playing"><Artwork color={current.color} label={current.title} /><div className="now-meta"><strong>{current.title}</strong><span>{current.artist}</span></div><button className={liked.includes(current.id) ? "like-button liked" : "like-button"} onClick={() => toggleLike(current.id)} aria-label="Like current track"><Heart size={16} fill={liked.includes(current.id) ? "currentColor" : "none"} /></button></div>
        <div className="player-center"><div className="player-controls"><button className="control-button" aria-label="Shuffle"><Shuffle size={16} /></button><button className="control-button" aria-label="Previous"><SkipBack size={18} fill="currentColor" /></button><button className="play-button" onClick={() => setPlaying(!playing)} aria-label={playing ? "Pause" : "Play"}>{playing ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}</button><button className="control-button" aria-label="Next"><SkipForward size={18} fill="currentColor" /></button><button className="control-button" aria-label="Repeat"><Repeat size={16} /></button></div><div className="progress-row"><span>0:00</span><div className="progress-track"><div className={playing ? "progress-fill moving" : "progress-fill"} /></div><span>{current.duration}</span></div></div>
        <div className="player-extra"><button className="control-button" aria-label="Queue"><ListMusic size={18} /></button><Volume2 size={18} /><div className="volume-track"><div /></div><Music2 size={17} /></div>
      </footer>
    </div>
  );
}