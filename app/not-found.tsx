"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

type Lang = "EN" | "HI" | "TE";
type Scene = "rotunda" | "corridor" | "room" | "archive";
type Note = { name: string; message: string; date: string };
type Room = { url: string; label: string; target: string; hint: string };

const translations = {
  EN: {
    eyebrow: "THE HOUSE AT THE EDGE OF THE INTERNET", title: "Every lost address becomes a room.",
    desc: "Your missing page has a place here.",
    explore: "Enter the house", home: "Return home", your: "THE ADDRESS YOU ARRIVED WITH",
    guest: "Guestbook", find: "Find a room", way: "A way back", hidden: "Find the key",
    search: "Search lost addresses…", send: "Leave your note", name: "Your name (optional)",
    message: "A note for the next person who gets lost…", close: "Close", back: "Back to the rotunda",
    archive: "Open the archive", missing: "The address you asked for has no page. The house has made room for it.",
    suggest: "A way back", note: "A house for every address that went missing.",
    roomTitle: "The lost & found.", roomDesc: "Tap an object.",
    choose: "Explore the objects.", enter: "Enter this room", return: "Return to the rotunda",
    current: "YOUR ROOM", roomWall: "THE ROTUNDA · LOST ADDRESSES", copied: "COPIED"
  },
  HI: {
    eyebrow: "इंटरनेट के किनारे पर बना घर", title: "हर खोया हुआ पता एक कमरा बन जाता है।",
    desc: "हज़ार दरवाज़े। हज़ार खोई जगहें। और अब, एक कमरा आपका भी है।",
    explore: "घर में प्रवेश करें", home: "मुखपृष्ठ पर लौटें", your: "आप जिस पते से आए",
    guest: "अतिथि-पुस्तिका", find: "कमरा खोजें", way: "वापसी का रास्ता", hidden: "चाबी खोजें",
    search: "खोए हुए पते खोजें…", send: "अपना संदेश छोड़ें", name: "आपका नाम (वैकल्पिक)",
    message: "अगले भटके हुए यात्री के लिए संदेश…", close: "बंद करें", back: "गोल कक्ष में लौटें",
    archive: "अभिलेखागार खोलें", missing: "आपके पते का पृष्ठ नहीं मिला। घर ने उसके लिए जगह बना दी है।",
    suggest: "वापस जाने का रास्ता", note: "हर खोए हुए पते के लिए एक घर।",
    roomTitle: "आपके लिए एक कमरा रखा गया है।", roomDesc: "यहाँ से गुज़रे लोगों की कुछ निशानियाँ इस घर ने सँभाल रखी हैं।",
    choose: "कमरे की कोई वस्तु चुनें।", enter: "इस कमरे में जाएँ", return: "गोल कक्ष में लौटें",
    current: "आपका कमरा", roomWall: "गोल कक्ष · खोए हुए पते", copied: "कॉपी हुआ"
  },
  TE: {
    eyebrow: "ఇంటర్నెట్ అంచున ఉన్న ఇల్లు", title: "ప్రతి తప్పిపోయిన చిరునామా ఒక గదిగా మారుతుంది.",
    desc: "వెయ్యి తలుపులు. వెయ్యి మరిచిపోయిన ప్రదేశాలు. ఇప్పుడు మీకో గది.",
    explore: "ఇంట్లోకి వెళ్లండి", home: "హోమ్‌కు తిరిగి వెళ్లండి", your: "మీరు వచ్చిన చిరునామా",
    guest: "అతిథి పుస్తకం", find: "గదిని వెతకండి", way: "తిరిగి వెళ్లే దారి", hidden: "తాళం చెవిని కనుగొనండి",
    search: "తప్పిపోయిన చిరునామాలు…", send: "మీ సందేశాన్ని వదలండి", name: "మీ పేరు (ఐచ్ఛికం)",
    message: "తర్వాత దారి తప్పిన వారి కోసం సందేశం…", close: "మూసివేయి", back: "మందిరానికి తిరిగి వెళ్లండి",
    archive: "ఆర్కైవ్ తెరవండి", missing: "మీ చిరునామాకు పేజీ లేదు. ఇల్లు దానికి ఒక గదిని ఉంచింది.",
    suggest: "తిరిగి వెళ్లే దారి", note: "ప్రతి తప్పిపోయిన చిరునామాకు ఒక ఇల్లు.",
    roomTitle: "మీ కోసం ఒక గది సిద్ధంగా ఉంది.", roomDesc: "ఈ ఇంటి గుండా వెళ్లిన వారి జ్ఞాపకాలను ఇక్కడ ఉంచారు.",
    choose: "గదిలోని ఒక వస్తువును ఎంచుకోండి.", enter: "ఈ గదిలోకి వెళ్లండి", return: "మందిరానికి తిరిగి వెళ్లండి",
    current: "మీ గది", roomWall: "గుండ్రని మందిరం · తప్పిపోయిన చిరునామాలు", copied: "కాపీ అయింది"
  }
};

const rooms: Room[] = [
  { url: "/contcat", label: "THE QUIET STUDY", target: "/contact", hint: "A mistyped contact page" },
  { url: "/abotu", label: "THE MIRROR ROOM", target: "/about", hint: "A page that almost had a name" },
  { url: "/docs/v2", label: "THE BLUE ARCHIVE", target: "/archive", hint: "A forgotten document" },
  { url: "/my-lost-page", label: "THE ROOM OF ECHOES", target: "/archive", hint: "A page left behind" },
  { url: "/deeply/lost", label: "THE SUNKEN ROOM", target: "/archive", hint: "A nested address" },
  { url: "/old/blog", label: "THE PAPER GALLERY", target: "/archive", hint: "An old journal" },
  { url: "/projectx", label: "THE CLOCKWORK ROOM", target: "/archive", hint: "A project no longer here" },
  { url: "/images/404", label: "THE PALE GALLERY", target: "/archive", hint: "An image that vanished" },
  { url: "/archive/2020", label: "THE DUSTY ANNEX", target: "/archive", hint: "An old archive" },
  { url: "/untitled", label: "THE UNNAMED ROOM", target: "/archive", hint: "A room without a title" },
  { url: "/temp", label: "THE TEMPORARY ROOM", target: "/archive", hint: "A temporary place" },
  { url: "/missing", label: "THE EMPTY ROOM", target: "/archive", hint: "A missing destination" },
  { url: "/what/is/this", label: "THE CURIOUS ROOM", target: "/archive", hint: "A question with no page" }
];

const artifacts = [
  { id: "portrait", name: "The portrait", story: "The painted eyes seem to follow you. On the back: a visitor's initials, dated many years ago.", mark: "♙", pos: "portrait" },
  { id: "clock", name: "The old clock", story: "Its hands turn backwards for three seconds, returning a moment to whoever notices.", mark: "◷", pos: "clock" },
  { id: "globe", name: "The atlas of elsewhere", story: "The globe turns towards places that no longer have an address.", mark: "◎", pos: "globe" },
  { id: "book", name: "The open book", story: "A new line appears in the margin. It contains the address you arrived with.", mark: "▤", pos: "book" },
  { id: "hourglass", name: "The hourglass", story: "The sand rises instead of falling. The room gives you a few seconds back.", mark: "⌛", pos: "hourglass" },
  { id: "letter", name: "The sealed letter", story: "A letter addressed to the next person who finds their way here.", mark: "✉", pos: "letter" },
  { id: "key", name: "The brass key", story: "It opens the hidden room. A place reserved for addresses the house cannot forget.", mark: "⚿", pos: "key" }
];

function guessDestination(path: string) {
  const p = path.toLowerCase();
  if (/contcat|contakt|conatct/.test(p)) return "/contact";
  if (/abotu|abot|aboutt/.test(p)) return "/about";
  if (/archiv|arhive/.test(p)) return "/archive";
  if (/homee|hme/.test(p)) return "/";
  return null;
}

export default function NotFoundExperience() {
  const [scene, setScene] = useState<Scene>("rotunda");
  const [address, setAddress] = useState("/lost");
  const [lang, setLang] = useState<Lang>("EN");
  const [guest, setGuest] = useState(false);
  const [search, setSearch] = useState("");
  const [activeRoom, setActiveRoom] = useState<Room | null>(null);
  const [artifact, setArtifact] = useState<string | null>(null);
  const [archiveUnlocked, setArchiveUnlocked] = useState(false);
  const [notes, setNotes] = useState<Note[]>([]);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const t = translations[lang];
  const destination = useMemo(() => guessDestination(address), [address]);
  const visibleRooms = useMemo(() => rooms.filter(r => `${r.url} ${r.label}`.toLowerCase().includes(search.toLowerCase())), [search]);
  const selectedArtifact = artifacts.find(a => a.id === artifact);

  useEffect(() => {
    const syncPath = () => {
      setAddress(window.location.pathname);
      setScene("rotunda");
      setActiveRoom(null);
      setArtifact(null);
    };
    syncPath();
    try { setNotes(JSON.parse(localStorage.getItem("house-guestbook") || "[]")); } catch { setNotes([]); }
    if ("serviceWorker" in navigator) navigator.serviceWorker.register("/sw.js").catch(() => {});
    window.addEventListener("popstate", syncPath);
    return () => window.removeEventListener("popstate", syncPath);
  }, []);

  function navigateToRoom(room: Room) {
    window.history.pushState({ lostHouse: true }, "", room.url);
    setAddress(room.url);
    setActiveRoom(room);
    setArtifact(null);
    setScene("corridor");
  }

  function openOwnRoom() {
    setActiveRoom({ url: address, label: "YOUR LOST ROOM", target: destination || "/archive", hint: "The page you tried to reach" });
    setArtifact(null);
    setScene("corridor");
  }

  function enterRoom() {
    setArtifact(null);
    setScene("room");
  }

  function stepRoom(direction: -1 | 1) {
    const current = Math.max(0, rooms.findIndex(r => r.url === (activeRoom?.url || address)));
    const next = rooms[(current + direction + rooms.length) % rooms.length];
    window.history.pushState({ lostHouse: true }, "", next.url);
    setAddress(next.url);
    setActiveRoom(next);
    setArtifact(null);
  }

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(window.location.origin + address);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch { setCopied(false); }
  }

  function addNote() {
    if (!message.trim()) return;
    const next = [{ name: name.trim() || "A fellow wanderer", message: message.trim().slice(0, 220), date: new Date().toLocaleDateString() }, ...notes].slice(0, 30);
    setNotes(next);
    try { localStorage.setItem("house-guestbook", JSON.stringify(next)); } catch { /* private browsing */ }
    setMessage(""); setName("");
  }

  function returnToRotunda() { setScene("rotunda"); setActiveRoom(null); setArtifact(null); }

  return (
    <main className={`rotunda-app scene-${scene}`}>
      <div className="rotunda-bg" />
      <div className="rotunda-vignette" />
      <div className="film-grain" />

      <header className="top-controls">
        <Link href="/" className="wordmark"><b>✳</b><span>THE LAST HOUSE<small>ON THE INTERNET</small></span></Link>
        <div className="control-set">
          
          <label className="language">{lang === "EN" ? "Language" : lang === "HI" ? "भाषा" : "భాష"}
            <select value={lang} onChange={e => setLang(e.target.value as Lang)} aria-label="Language">
              <option value="EN">EN</option><option value="HI">हिं</option><option value="TE">తె</option>
            </select>
          </label>
          <Link href="/" className="home-link">⌂ {t.home}</Link>
        </div>
      </header>

      {scene === "rotunda" && <>
        <section className="hero-copy">
          <span className="eyebrow">{t.eyebrow}</span>
          <h1>{t.title}</h1>
          <p>{t.desc}</p>
          <div className="your-address"><small>{t.your}</small><strong>{address}</strong><button onClick={copyAddress}>{copied ? t.copied : "COPY ADDRESS ↗"}</button></div>
          <div className="hero-actions">
            <button className="gold-button" onClick={openOwnRoom}>{t.explore} ↗</button>
            {destination ? <Link className="quiet-link" href={destination}>{t.suggest}: {destination}</Link> : <Link className="quiet-link" href="/">{t.home}</Link>}
          </div>
        </section>

        <section className="rotunda-wall" aria-label="Lost rooms in the rotunda">
          <div className="wall-heading">{t.roomWall}</div>
          <div className="wall-rooms">
            {rooms.map((room, i) => (
              <button key={room.url} className={`room-plaque plaque-${i}`} onClick={() => navigateToRoom(room)} aria-label={`Open ${room.url}, ${room.label}`}>
                <span>{room.url}</span><small>{room.label}</small>
              </button>
            ))}
            <button className="room-plaque own-plaque" onClick={openOwnRoom} aria-label={`Open your missing address ${address}`}>
              <span>{address}</span><small>{t.current}</small>
            </button>
          </div>
        </section>

        <nav className="side-rail" aria-label="House tools">
          <button onClick={() => setGuest(true)}>♧ <span>{t.guest}</span></button>
          <button onClick={() => document.getElementById("room-search")?.focus()}>⌕ <span>{t.find}</span></button>
          <button onClick={() => destination ? window.location.assign(destination) : setScene("archive")}>◎ <span>{t.way}</span></button>
          <button onClick={() => { setActiveRoom({ url: address, label: "YOUR LOST ROOM", target: destination || "/archive", hint: "A brass key is waiting somewhere in this room." }); setArtifact(null); setScene("room"); }}>⚿ <span>{t.hidden}</span></button>
        </nav>
        <div className="room-search">
          <input id="room-search" value={search} onChange={e => setSearch(e.target.value)} placeholder={t.search} aria-label={t.search} />
          {search && <div className="search-results">{visibleRooms.slice(0, 6).map(r => <button key={r.url} onClick={() => { navigateToRoom(r); setSearch(""); }}>{r.url}<small>{r.label}</small></button>)}
            {visibleRooms.length === 0 && <span className="no-results">No room in the index yet.</span>}</div>}
        </div>
      </>}

      {scene === "corridor" && <section className="scene-panel">
        <span className="eyebrow">ROOM FOUND</span>
        <h2>{activeRoom?.label === "YOUR LOST ROOM" ? "Your room." : activeRoom?.label || "A forgotten room."}</h2>
        <p>{activeRoom?.hint || t.missing}</p>
        <div className="address-card"><small>THE ADDRESS ON THIS DOOR</small><strong>{activeRoom?.url || address}</strong></div>
        {activeRoom?.target && <p className="suggestion">{t.suggest}: <Link href={activeRoom.target}>{activeRoom.target}</Link></p>}
        <button className="gold-button" onClick={enterRoom}>{t.enter} ↗</button>
        <button className="text-button" onClick={returnToRotunda}>{t.back}</button>
      </section>}

      {scene === "room" && <>
        <div className="room-photo" />
        <section className="scene-panel room-panel">
          <span className="eyebrow">THE ROOM OF LOST THINGS</span>
          <h2>{t.roomTitle}</h2>
          <p>{t.roomDesc}</p>
          <div className="address-card"><small>THIS ROOM BELONGS TO</small><strong>{activeRoom?.url || address}</strong></div>
          {selectedArtifact && <div className="artifact-detail" aria-live="polite"><b>{selectedArtifact.name}</b><span>{selectedArtifact.story}</span>{selectedArtifact.id === "key" && <button className="key-unlock" onClick={() => { setArchiveUnlocked(true); setScene("archive"); }}>Use the key · Open the hidden room ↗</button>}</div>}
          <div className="room-navigation">
            <button onClick={() => stepRoom(-1)}>← Previous room</button>
            <button onClick={() => stepRoom(1)}>Next room →</button>
          </div>
        </section>
        <div className="object-hotspots" aria-label="Interactive objects in the room">
          {artifacts.map(a => <button key={a.id} className={`object-hotspot hotspot-${a.pos} ${artifact === a.id ? "active" : ""}`} onClick={() => setArtifact(a.id)} aria-label={a.name} title={a.name}><span>{a.mark}</span><small>{a.name}</small></button>)}
        </div>
        <button className="room-back" onClick={returnToRotunda}>← {t.return}</button>
      </>}

      {scene === "archive" && <section className="scene-panel archive-panel">
        <span className="eyebrow">THE HIDDEN ROOM</span>
        <h2>The house<br/><em>remembers.</em></h2>
        <p>{archiveUnlocked ? "The key fits. Your address has a place here." : "A quiet place for everything that went missing."}</p>
        <div className="address-card"><small>KEPT SAFE</small><strong>{activeRoom?.url || address}</strong></div>
        <button className="gold-button" onClick={() => setGuest(true)}>Read the guestbook ↗</button>
        <Link href="/" className="text-button">Return to the homepage ↗</Link>
        <button className="text-button" onClick={returnToRotunda}>{t.back}</button>
      </section>}

      <footer className="bottom-note"><span>✧ {t.note}</span><button onClick={copyAddress}>{copied ? t.copied : "COPY LOST ADDRESS"}</button></footer>

      {guest && <div className="modal-scrim" onClick={() => setGuest(false)}>
        <section className="guestbook-modal" onClick={e => e.stopPropagation()} role="dialog" aria-modal="true" aria-labelledby="guest-title">
          <button className="modal-close" onClick={() => setGuest(false)} aria-label={t.close}>×</button>
          <span className="eyebrow">THE HOUSE REMEMBERS</span><h2 id="guest-title">{t.guest}</h2>
          <p>Leave a note for the next wanderer.</p>
          <input value={name} onChange={e => setName(e.target.value)} placeholder={t.name} maxLength={35} />
          <textarea value={message} onChange={e => setMessage(e.target.value)} placeholder={t.message} maxLength={220} />
          <button className="gold-button" onClick={addNote}>{t.send}</button>
          <div className="guest-notes">{notes.map((n, i) => <article key={`${n.date}-${i}`}><b>{n.name}</b><small>{n.date}</small><p>{n.message}</p></article>)}</div>
        </section>
      </div>}
    </main>
  );
}
