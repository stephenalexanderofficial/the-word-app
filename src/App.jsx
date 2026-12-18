import React, { useState, useEffect } from "react";
import {
  BookOpen,
  Church,
  MessageCircle,
  Radio,
  Rows3,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Share2,
  StickyNote,
  Volume2,
  VolumeX,
  Send,
  X,
  Cloud,
} from "lucide-react";

const LANGS = [
  { id: "en", label: "English", speech: "en-US" },
  { id: "hi", label: "हिन्दी (Hindi)", speech: "hi-IN" },
  { id: "pa", label: "ਪੰਜਾਬੀ (Punjabi)", speech: "pa-IN" },
  { id: "ml", label: "മലയാളം (Malayalam)", speech: "ml-IN" },
  { id: "es", label: "Español", speech: "es-ES" },
  { id: "fr", label: "Français", speech: "fr-FR" },
  { id: "ta", label: "தமிழ் (Tamil)", speech: "ta-IN" },
  { id: "te", label: "తెలుగు (Telugu)", speech: "te-IN" },
];

const TABS = [
  { id: "read", label: "Read", icon: BookOpen },
  { id: "ask", label: "Ask", icon: MessageCircle },
  { id: "live", label: "Live", icon: Radio },
  { id: "church", label: "Church", icon: Church },
  { id: "more", label: "More", icon: Rows3 },
];

const BOOKS = [
  { id: 1, name: "Genesis", testament: "ot", chapters: 50, author: "Moses", audience: "Israelites after the Exodus", date: "c. 1445–1405 BC", location: "Wilderness of Sinai", purpose: "To reveal God as Creator and trace His covenant promises.", setting: "Recorded as Israel prepared to enter the Promised Land." },
  { id: 2, name: "Exodus", testament: "ot", chapters: 40, author: "Moses", audience: "Israelites", date: "c. 1445–1405 BC", location: "Sinai Peninsula", purpose: "God's redemption of Israel from slavery.", setting: "After 400 years in Egypt." },
  { id: 19, name: "Psalms", testament: "ot", chapters: 150, author: "David, Asaph & others", audience: "God's people", date: "c. 1440–500 BC", location: "Jerusalem", purpose: "Inspired prayers and praises.", setting: "Tabernacle and Temple worship." },
  { id: 20, name: "Proverbs", testament: "ot", chapters: 31, author: "Solomon & others", audience: "Seekers of wisdom", date: "c. 970–700 BC", location: "Jerusalem", purpose: "Practical wisdom in the fear of the Lord.", setting: "Royal court instruction." },
  { id: 23, name: "Isaiah", testament: "ot", chapters: 66, author: "Isaiah", audience: "Judah & nations", date: "c. 740–680 BC", location: "Jerusalem", purpose: "Call to repentance and Messianic prophecy.", setting: "Assyrian threat." },
  { id: 40, name: "Matthew", testament: "nt", chapters: 28, author: "Matthew", audience: "Jewish believers", date: "c. AD 55–65", location: "Antioch / Judea", purpose: "Jesus as the promised Messiah and King.", setting: "Bridges OT and NT." },
  { id: 41, name: "Mark", testament: "nt", chapters: 16, author: "John Mark", audience: "Roman believers", date: "c. AD 55–65", location: "Rome", purpose: "Jesus as the Suffering Servant.", setting: "Peter's preaching." },
  { id: 42, name: "Luke", testament: "nt", chapters: 24, author: "Luke", audience: "Theophilus & Gentiles", date: "c. AD 60–62", location: "Rome", purpose: "Orderly historical account of Jesus.", setting: "Mercy to all nations." },
  { id: 43, name: "John", testament: "nt", chapters: 21, author: "Apostle John", audience: "All believers & seekers", date: "c. AD 85–95", location: "Ephesus", purpose: "That you may believe Jesus is the Christ, the Son of God.", setting: "Emphasizes Christ's deity." },
  { id: 44, name: "Acts", testament: "nt", chapters: 28, author: "Luke", audience: "Theophilus & Church", date: "c. AD 62–64", location: "Rome", purpose: "Spread of the Gospel by the Holy Spirit.", setting: "Birth of the Church." },
  { id: 45, name: "Romans", testament: "nt", chapters: 16, author: "Apostle Paul", audience: "Church in Rome", date: "c. AD 57", location: "Corinth", purpose: "Justification by faith alone.", setting: "Unifying Jew and Gentile." },
  { id: 66, name: "Revelation", testament: "nt", chapters: 22, author: "Apostle John", audience: "7 churches of Asia", date: "c. AD 95", location: "Patmos", purpose: "Victory of the Lamb.", setting: "Exile under Domitian." },
];

const INITIAL_CHURCHES = [
  {
    id: "c1",
    name: "Grace Fellowship Assembly",
    city: "Pune",
    address: "Sector 29, Ravet, Pimpri-Chinchwad",
    pastorMessage: "Stand firm on Scripture alone. Let the Word of Christ dwell in you richly in all wisdom.",
  },
  {
    id: "c2",
    name: "Calvary Reformed Baptist Church",
    city: "Mumbai",
    address: "Bandra West, Near Hill Road",
    pastorMessage: "Grace is not just pardon for sin—it is power for a transformed life.",
  },
];

function getStudyDetails(book, ch, v) {
  return {
    stephenNote: `1. Background & Context:\n${book.name} ${ch}:${v} was written by ${book.author} to ${book.audience} (${book.date}, from ${book.location}).\n\n2. What the Verse Is Saying:\nIn its plain, literal sense, this verse reveals God's sovereign grace, holiness, and redemptive purpose centered on Jesus Christ.\n\n3. Cross-References:\n• 2 Timothy 3:16–17\n• Acts 17:11\n• John 5:39`,
  };
}

function buildAskResponse(question) {
  const q = question.trim();
  return {
    question: q,
    biblicalAnswer: `Every spiritual question like "${q}" must be examined through the whole counsel of God's Word (2 Timothy 3:16–17; Acts 17:11).`,
    stephenNote: `1. Background & Context:\nTo answer "${q}" faithfully, we begin with historical and literary context.\n\n2. Cross-References:\n• Acts 17:11\n• 2 Timothy 2:15\n• Ephesians 2:8–9`,
  };
}

function getVerses(bookId, ch) {
  const book = BOOKS.find((b) => b.id === bookId) ?? BOOKS[0];
  if (bookId === 43 && ch === 3) {
    return [
      { verse: 16, text: "God showed His great love for the world by giving His only Son, so that everyone who trusts in Him will have everlasting life." },
      { verse: 17, text: "He did not send His Son to condemn the world, but to rescue the world through Him." },
      { verse: 18, text: "Whoever believes in Him is not condemned, while unbelief keeps a person under judgment." },
    ];
  }
  return [
    { verse: 1, text: `Study opening for ${book.name} chapter ${ch}. Tap this verse to inspect Background and Stephen's Note.` },
    { verse: 2, text: `Written to ${book.audience} (${book.date}) from ${book.location}.` },
    { verse: 3, text: `Core Purpose: ${book.purpose}` },
  ];
}

export default function App() {
  const [tab, setTab] = useState("read");
  const [lang, setLang] = useState("en");
  const [night, setNight] = useState(false);
  const [bookId, setBookId] = useState(43);
  const [ch, setCh] = useState(3);
  const [selectedV, setSelectedV] = useState(16);
  const [view, setView] = useState("read");
  const [side, setSide] = useState("nt");
  const [langMenu, setLangMenu] = useState(false);

  const [bookmarks, setBookmarks] = useState([]);
  const [notes, setNotes] = useState({});
  const [chapterVerses, setChapterVerses] = useState([]);
  const [loadingVerses, setLoadingVerses] = useState(false);
  const [verseError, setVerseError] = useState("");

  const [speaking, setSpeaking] = useState(false);
  const [copied, setCopied] = useState(false);
  const [studyOpen, setStudyOpen] = useState(false);
  const [noteOpen, setNoteOpen] = useState(false);
  const [noteText, setNoteText] = useState("");
  const [noteSaved, setNoteSaved] = useState(false);

  const [askInput, setAskInput] = useState("");
  const [askHistory, setAskHistory] = useState([]);
  const meetings = [
    { id: "m1", title: "Sunday Worship Live", host: "Grace Fellowship Assembly", time: "Today · 9:30 AM" },
    { id: "m2", title: "Evening Bible Study", host: "Calvary Church", time: "Today · 7:00 PM" },
  ];

  const currentLang = LANGS.find((l) => l.id === lang) ?? LANGS[0];
  const book = BOOKS.find((b) => b.id === bookId) ?? BOOKS[0];
  const verses = chapterVerses.length > 0 ? chapterVerses : getVerses(bookId, ch);
  const activeVerse = verses.find((v) => v.verse === selectedV) ?? verses[0];
  const verseKey = `${lang}:${bookId}:${ch}:${activeVerse?.verse ?? 1}`;
  const isBookmarked = bookmarks.some((b) => b.id === verseKey);
  const study = getStudyDetails(book, ch, activeVerse?.verse ?? 1);

  useEffect(() => {
    let cancelled = false;
    async function loadChapter() {
      setLoadingVerses(true);
      setVerseError("");
      try {
        const refQuery = encodeURIComponent(`${book.name} ${ch}`);
        const res = await fetch(`https://bible-api.com/${refQuery}?translation=kjv`);
        if (!res.ok) throw new Error("Unable to load chapter");
        const data = await res.json();
        if (!cancelled && Array.isArray(data.verses) && data.verses.length > 0) {
          setChapterVerses(data.verses.map((item) => ({ verse: item.verse, text: (item.text || "").trim() })));
        } else if (!cancelled) {
          setChapterVerses(getVerses(book.id, ch));
        }
      } catch {
        if (!cancelled) {
          setVerseError("Offline mode — showing study summary.");
          setChapterVerses(getVerses(book.id, ch));
        }
      } finally {
        if (!cancelled) setLoadingVerses(false);
      }
    }
    void loadChapter();
    return () => { cancelled = true; };
  }, [book.id, book.name, ch]);

  useEffect(() => {
    setNoteText(notes[verseKey] ?? "");
    setNoteSaved(false);
  }, [verseKey, notes]);

  function handleSpeak() {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    const u = new SpeechSynthesisUtterance(`${book.name} chapter ${ch}. ` + verses.map((v) => v.text).join(" "));
    u.lang = currentLang.speech;
    u.onend = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(u);
  }

  function handleBookmark() {
    const item = { id: verseKey, lang, bookId, bookName: book.name, ch, v: activeVerse.verse, text: activeVerse.text };
    if (isBookmarked) {
      setBookmarks((prev) => prev.filter((b) => b.id !== verseKey));
    } else {
      setBookmarks((prev) => [item, ...prev]);
    }
  }

  function handleSaveNote() {
    setNotes((prev) => ({ ...prev, [verseKey]: noteText.trim() }));
    setNoteSaved(true);
    setTimeout(() => { setNoteSaved(false); setNoteOpen(false); }, 800);
  }

  function handleShare() {
    const text = `${book.name} ${ch}:${activeVerse.verse}\n${activeVerse.text}`;
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  const bg = night ? "bg-slate-950 text-slate-100" : "bg-stone-50 text-stone-900";
  const surface = night ? "bg-slate-900 border-slate-800" : "bg-white border-stone-200";
  const muted = night ? "text-slate-400" : "text-stone-500";

  return (
    <div className={`mx-auto flex h-screen max-w-md flex-col overflow-hidden border-x ${bg} ${night ? "border-slate-800" : "border-stone-200"} shadow-xl`}>
      <header className={`relative flex items-center justify-between border-b px-3 py-2.5 ${surface}`}>
        <div>
          <h1 className="font-serif text-lg font-semibold leading-tight">The Word</h1>
          <p className="flex items-center gap-1 text-[10px] text-amber-600"><Cloud className="size-3" /> Ready</p>
        </div>
        <div className="flex items-center gap-1.5">
          <button type="button" onClick={() => setLangMenu((v) => !v)} className={`rounded-full border px-2.5 py-1.5 text-xs ${surface}`}>{currentLang.id.toUpperCase()}</button>
          <button type="button" onClick={() => setNight((n) => !n)} className={`rounded-full border px-2.5 py-1.5 text-xs ${surface}`}>{night ? "Day" : "Night"}</button>
        </div>
        {langMenu && (
          <div className={`absolute right-3 top-12 z-30 w-36 overflow-hidden rounded-xl border shadow-lg ${surface}`}>
            {LANGS.map((l) => (
              <button key={l.id} type="button" onClick={() => { setLang(l.id); setLangMenu(false); }} className={`block w-full px-3 py-2 text-left text-xs ${l.id === lang ? "bg-amber-500/15 font-medium" : ""}`}>{l.label}</button>
            ))}
          </div>
        )}
      </header>

      <main className="min-h-0 flex-1 overflow-y-auto px-3 py-3">
        {tab === "read" && (
          <div className="space-y-3">
            <div className="flex gap-1.5">
              <button type="button" onClick={() => { setSide("ot"); setView("books"); }} className={`flex-1 rounded-full border py-1.5 text-xs font-medium ${book.testament === "ot" ? "border-amber-500 bg-amber-500/15" : surface}`}>Old Testament</button>
              <button type="button" onClick={() => { setSide("nt"); setView("books"); }} className={`flex-1 rounded-full border py-1.5 text-xs font-medium ${book.testament === "nt" ? "border-amber-500 bg-amber-500/15" : surface}`}>New Testament</button>
            </div>

            <div className="flex items-center justify-between">
              <button type="button" onClick={() => setView("chapters")} className="font-serif text-lg font-semibold hover:text-amber-600">{book.name} {ch}:{selectedV}</button>
              <div className="flex gap-1">
                <button type="button" onClick={handleSpeak} className={`rounded-full border px-2.5 py-1 text-xs ${surface}`}>{speaking ? <VolumeX className="size-3.5" /> : <Volume2 className="size-3.5" />}</button>
                <button type="button" onClick={() => ch > 1 && setCh(ch - 1)} className={`rounded-full border p-1.5 ${surface}`}><ChevronLeft className="size-4" /></button>
                <button type="button" onClick={() => ch < book.chapters && setCh(ch + 1)} className={`rounded-full border p-1.5 ${surface}`}><ChevronRight className="size-4" /></button>
              </div>
            </div>

            {view === "books" ? (
              <div className="grid grid-cols-2 gap-1.5">
                {BOOKS.filter((b) => b.testament === side).map((b) => (
                  <button key={b.id} type="button" onClick={() => { setBookId(b.id); setCh(1); setSelectedV(1); setView("chapters"); }} className={`flex items-center justify-between rounded-xl border px-3 py-2 text-xs ${b.id === bookId ? "border-amber-500 bg-amber-500/10 font-semibold" : surface}`}>
                    <span className="truncate">{b.name}</span><span className={muted}>{b.chapters}</span>
                  </button>
                ))}
              </div>
            ) : view === "chapters" ? (
              <div className="grid grid-cols-6 gap-1.5">
                {Array.from({ length: book.chapters }, (_, i) => i + 1).map((c) => (
                  <button key={c} type="button" onClick={() => { setCh(c); setSelectedV(1); setView("read"); }} className={`rounded-lg border py-2 text-xs ${c === ch ? "border-amber-500 bg-amber-500/20 font-semibold" : surface}`}>{c}</button>
                ))}
              </div>
            ) : (
              <div className="space-y-2">
                {loadingVerses && <div className={`rounded-xl border p-4 text-center text-xs ${surface} ${muted}`}>Loading {book.name} {ch}...</div>}
                {verseError && <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-2 text-[11px] text-amber-700">{verseError}</div>}
                {verses.map((v) => (
                  <div key={v.verse} onClick={() => { setSelectedV(v.verse); setStudyOpen(true); }} className={`cursor-pointer rounded-xl border p-3 transition ${selectedV === v.verse ? "border-amber-500 bg-amber-500/15" : surface}`}>
                    <span className="mr-1.5 text-xs font-bold text-amber-600">{v.verse}</span>
                    <span className="font-serif text-sm leading-relaxed">{v.text}</span>
                  </div>
                ))}
                <div className="flex gap-1.5 pt-2">
                  <button type="button" onClick={handleBookmark} className={`flex flex-1 items-center justify-center gap-1 rounded-full border py-2 text-xs font-medium ${isBookmarked ? "border-amber-500 bg-amber-500/15" : surface}`}><Bookmark className="size-3.5" /> {isBookmarked ? "Saved" : "Bookmark"}</button>
                  <button type="button" onClick={handleShare} className={`flex flex-1 items-center justify-center gap-1 rounded-full border py-2 text-xs font-medium ${surface}`}><Share2 className="size-3.5" /> {copied ? "Copied" : "Share"}</button>
                  <button type="button" onClick={() => setNoteOpen((n) => !n)} className={`flex flex-1 items-center justify-center gap-1 rounded-full border py-2 text-xs font-medium ${surface}`}><StickyNote className="size-3.5" /> Note</button>
                </div>
              </div>
            )}

            {studyOpen && activeVerse && (
              <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-2 sm:items-center">
                <div className={`max-h-[82vh] w-full max-w-md space-y-2.5 overflow-y-auto rounded-2xl border p-4 text-xs shadow-2xl ${surface}`}>
                  <div className="flex items-center justify-between border-b pb-2">
                    <p className="font-serif text-base font-semibold text-amber-600">{book.name} {ch}:{activeVerse.verse}</p>
                    <button type="button" onClick={() => setStudyOpen(false)}><X className="size-4" /></button>
                  </div>
                  <div className="rounded-xl bg-amber-500/10 p-3 leading-relaxed">
                    <p className="font-semibold text-amber-700">Stephen&apos;s Biblical Note</p>
                    <p className="mt-1 whitespace-pre-line">{study.stephenNote}</p>
                  </div>
                </div>
              </div>
            )}

            {noteOpen && (
              <div className={`rounded-2xl border p-3 ${surface}`}>
                <textarea value={noteText} onChange={(e) => setNoteText(e.target.value)} rows={3} placeholder="Write your reflection..." className={`w-full rounded-xl border p-2 text-xs outline-none ${surface}`} />
                <div className="mt-2 flex justify-end gap-2">
                  <button type="button" onClick={() => setNoteOpen(false)} className={`rounded-full border px-3 py-1 text-xs ${surface}`}>Cancel</button>
                  <button type="button" onClick={handleSaveNote} className="rounded-full bg-amber-600 px-3 py-1 text-xs font-medium text-white">{noteSaved ? "Saved" : "Save Note"}</button>
                </div>
              </div>
            )}
          </div>
        )}

        {tab === "ask" && (
          <div className="space-y-3">
            <form onSubmit={(e) => { e.preventDefault(); if (!askInput.trim()) return; setAskHistory((prev) => [buildAskResponse(askInput), ...prev]); setAskInput(""); }} className="flex gap-1.5">
              <input value={askInput} onChange={(e) => setAskInput(e.target.value)} placeholder="Ask any biblical question..." className={`flex-1 rounded-full border px-3 py-2 text-xs outline-none ${surface}`} />
              <button type="submit" className="rounded-full bg-amber-600 px-3.5 text-white"><Send className="size-4" /></button>
            </form>
            {askHistory.map((item, idx) => (
              <div key={idx} className={`space-y-2 rounded-2xl border p-3 text-xs ${surface}`}>
                <p className="font-semibold text-amber-600">Q: {item.question}</p>
                <p>{item.biblicalAnswer}</p>
                <div className="rounded-xl bg-amber-500/10 p-2.5 whitespace-pre-line">{item.stephenNote}</div>
              </div>
            ))}
          </div>
        )}

        {tab === "live" && (
          <div className="space-y-2">
            {meetings.map((m) => (
              <div key={m.id} className={`flex items-center justify-between rounded-2xl border p-3 text-xs ${surface}`}>
                <div>
                  <p className="font-semibold">{m.title}</p>
                  <p className={`text-[10px] ${muted}`}>{m.host} · {m.time}</p>
                </div>
                <span className="rounded-full bg-amber-600 px-3 py-1.5 text-[11px] font-medium text-white">Live</span>
              </div>
            ))}
          </div>
        )}

        {tab === "church" && (
          <div className="space-y-2">
            {INITIAL_CHURCHES.map((c) => (
              <div key={c.id} className={`rounded-2xl border p-3 text-xs ${surface}`}>
                <p className="font-serif text-sm font-semibold">{c.name}</p>
                <p className={`text-[10px] ${muted}`}>{c.address}, {c.city}</p>
                <p className="mt-1 text-[11px]">{c.pastorMessage}</p>
              </div>
            ))}
          </div>
        )}

        {tab === "more" && (
          <div className={`space-y-2 rounded-2xl border p-3 text-xs ${surface}`}>
            <p className="font-semibold text-amber-600">Bookmarks ({bookmarks.length})</p>
            {bookmarks.map((b) => (
              <p key={b.id} className={muted}>{b.bookName} {b.ch}:{b.v} — {b.text}</p>
            ))}
          </div>
        )}
      </main>

      <nav className={`grid grid-cols-5 border-t ${surface}`}>
        {TABS.map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button key={t.id} type="button" onClick={() => setTab(t.id)} className={`flex flex-col items-center justify-center gap-0.5 py-2 text-[10px] ${active ? "font-semibold text-amber-600" : muted}`}>
              <Icon className="size-4" />{t.label}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
