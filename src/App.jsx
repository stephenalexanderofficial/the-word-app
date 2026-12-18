```react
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
  Search,
  MapPin,
  Phone,
  Clock,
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
  { id: 1, name: "Genesis", testament: "ot", chapters: 50, author: "Moses", audience: "Israelites after the Exodus", date: "c. 1445–1405 BC", location: "Sinai", purpose: "God as Creator and covenant promises." },
  { id: 2, name: "Exodus", testament: "ot", chapters: 40, author: "Moses", audience: "Israelites", date: "c. 1445–1405 BC", location: "Sinai", purpose: "Redemption from Egypt and the Law." },
  { id: 3, name: "Leviticus", testament: "ot", chapters: 27, author: "Moses", audience: "Israel & Priests", date: "c. 1445–1405 BC", location: "Sinai", purpose: "Living holy lives." },
  { id: 4, name: "Numbers", testament: "ot", chapters: 36, author: "Moses", audience: "Israelites", date: "c. 1445–1405 BC", location: "Wilderness", purpose: "Wilderness journey and God's faithfulness." },
  { id: 5, name: "Deuteronomy", testament: "ot", chapters: 34, author: "Moses", audience: "New generation of Israel", date: "c. 1406 BC", location: "Moab", purpose: "Renewing the covenant." },
  { id: 6, name: "Joshua", testament: "ot", chapters: 24, author: "Joshua", audience: "Israel", date: "c. 1400–1370 BC", location: "Canaan", purpose: "Entering the Promised Land." },
  { id: 7, name: "Judges", testament: "ot", chapters: 21, author: "Samuel (trad.)", audience: "Israel", date: "c. 1050–1000 BC", location: "Israel", purpose: "Cycle of sin and deliverance." },
  { id: 8, name: "Ruth", testament: "ot", chapters: 4, author: "Samuel (trad.)", audience: "Israel", date: "c. 1010 BC", location: "Bethlehem", purpose: "Loyal love and lineage of David." },
  { id: 9, name: "1 Samuel", testament: "ot", chapters: 31, author: "Samuel, Nathan, Gad", audience: "Israel", date: "c. 930 BC", location: "Israel", purpose: "Transition to kingship." },
  { id: 10, name: "2 Samuel", testament: "ot", chapters: 24, author: "Nathan & Gad", audience: "Israel", date: "c. 930 BC", location: "Jerusalem", purpose: "David's reign and covenant." },
  { id: 11, name: "1 Kings", testament: "ot", chapters: 22, author: "Jeremiah (trad.)", audience: "Exiles", date: "c. 560 BC", location: "Judah / Babylon", purpose: "Solomon's temple and divided kingdom." },
  { id: 12, name: "2 Kings", testament: "ot", chapters: 25, author: "Jeremiah (trad.)", audience: "Exiles", date: "c. 560 BC", location: "Judah / Babylon", purpose: "Fall of Israel and Judah." },
  { id: 13, name: "1 Chronicles", testament: "ot", chapters: 29, author: "Ezra (trad.)", audience: "Returned exiles", date: "c. 450 BC", location: "Jerusalem", purpose: "Covenant and temple worship." },
  { id: 14, name: "2 Chronicles", testament: "ot", chapters: 36, author: "Ezra (trad.)", audience: "Returned exiles", date: "c. 450 BC", location: "Jerusalem", purpose: "Hope of restoration." },
  { id: 15, name: "Ezra", testament: "ot", chapters: 10, author: "Ezra", audience: "Post-exilic Jews", date: "c. 440 BC", location: "Jerusalem", purpose: "Rebuilding the temple." },
  { id: 16, name: "Nehemiah", testament: "ot", chapters: 13, author: "Nehemiah", audience: "Post-exilic Jews", date: "c. 430 BC", location: "Jerusalem", purpose: "Rebuilding Jerusalem's walls." },
  { id: 17, name: "Esther", testament: "ot", chapters: 10, author: "Mordecai (trad.)", audience: "Jews in exile", date: "c. 460 BC", location: "Susa", purpose: "God's providence." },
  { id: 18, name: "Job", testament: "ot", chapters: 42, author: "Unknown", audience: "All believers", date: "c. 2000–1800 BC", location: "Uz", purpose: "God's sovereignty in suffering." },
  { id: 19, name: "Psalms", testament: "ot", chapters: 150, author: "David & others", audience: "God's people", date: "c. 1440–500 BC", location: "Jerusalem", purpose: "Prayers and praises." },
  { id: 20, name: "Proverbs", testament: "ot", chapters: 31, author: "Solomon & others", audience: "Seekers of wisdom", date: "c. 970–700 BC", location: "Jerusalem", purpose: "Wisdom in the fear of the Lord." },
  { id: 21, name: "Ecclesiastes", testament: "ot", chapters: 12, author: "Solomon", audience: "All humanity", date: "c. 935 BC", location: "Jerusalem", purpose: "Meaning found only in God." },
  { id: 22, name: "Song of Solomon", testament: "ot", chapters: 8, author: "Solomon", audience: "Israel", date: "c. 960 BC", location: "Jerusalem", purpose: "Covenant love." },
  { id: 23, name: "Isaiah", testament: "ot", chapters: 66, author: "Isaiah", audience: "Judah & nations", date: "c. 740–680 BC", location: "Jerusalem", purpose: "Repentance and Messianic prophecy." },
  { id: 24, name: "Jeremiah", testament: "ot", chapters: 52, author: "Jeremiah", audience: "Judah", date: "c. 627–585 BC", location: "Jerusalem", purpose: "New Covenant promise." },
  { id: 25, name: "Lamentations", testament: "ot", chapters: 5, author: "Jeremiah", audience: "Exiles", date: "c. 586 BC", location: "Jerusalem", purpose: "Hope in God's mercy." },
  { id: 26, name: "Ezekiel", testament: "ot", chapters: 48, author: "Ezekiel", audience: "Exiles in Babylon", date: "c. 593–571 BC", location: "Babylon", purpose: "God's glory and restoration." },
  { id: 27, name: "Daniel", testament: "ot", chapters: 12, author: "Daniel", audience: "Exiles in Babylon", date: "c. 535 BC", location: "Babylon", purpose: "God's sovereignty over empires." },
  { id: 28, name: "Hosea", testament: "ot", chapters: 14, author: "Hosea", audience: "Israel", date: "c. 755–715 BC", location: "Israel", purpose: "God's relentless love." },
  { id: 29, name: "Joel", testament: "ot", chapters: 3, author: "Joel", audience: "Judah", date: "c. 835 BC", location: "Jerusalem", purpose: "Outpouring of the Spirit." },
  { id: 30, name: "Amos", testament: "ot", chapters: 9, author: "Amos", audience: "Israel", date: "c. 760 BC", location: "Bethel", purpose: "Justice and righteousness." },
  { id: 31, name: "Obadiah", testament: "ot", chapters: 1, author: "Obadiah", audience: "Edom & Judah", date: "c. 586 BC", location: "Judah", purpose: "Judgment on pride." },
  { id: 32, name: "Jonah", testament: "ot", chapters: 4, author: "Jonah", audience: "Israel", date: "c. 760 BC", location: "Nineveh", purpose: "God's mercy to the nations." },
  { id: 33, name: "Micah", testament: "ot", chapters: 7, author: "Micah", audience: "Judah & Israel", date: "c. 735–700 BC", location: "Moresheth", purpose: "Justice and Messiah's birth." },
  { id: 34, name: "Nahum", testament: "ot", chapters: 3, author: "Nahum", audience: "Judah", date: "c. 663–612 BC", location: "Judah", purpose: "Nineveh's downfall." },
  { id: 35, name: "Habakkuk", testament: "ot", chapters: 3, author: "Habakkuk", audience: "Judah", date: "c. 607 BC", location: "Judah", purpose: "The righteous live by faith." },
  { id: 36, name: "Zephaniah", testament: "ot", chapters: 3, author: "Zephaniah", audience: "Judah", date: "c. 630 BC", location: "Jerusalem", purpose: "Day of the Lord." },
  { id: 37, name: "Haggai", testament: "ot", chapters: 2, author: "Haggai", audience: "Returned exiles", date: "520 BC", location: "Jerusalem", purpose: "Finish rebuilding the temple." },
  { id: 38, name: "Zechariah", testament: "ot", chapters: 14, author: "Zechariah", audience: "Returned exiles", date: "520–480 BC", location: "Jerusalem", purpose: "Messianic visions." },
  { id: 39, name: "Malachi", testament: "ot", chapters: 4, author: "Malachi", audience: "Post-exilic Jews", date: "c. 430 BC", location: "Jerusalem", purpose: "Call back to faithfulness." },
  { id: 40, name: "Matthew", testament: "nt", chapters: 28, author: "Matthew", audience: "Jewish believers", date: "c. AD 55–65", location: "Antioch / Judea", purpose: "Jesus the Messiah and King." },
  { id: 41, name: "Mark", testament: "nt", chapters: 16, author: "John Mark", audience: "Roman believers", date: "c. AD 55–65", location: "Rome", purpose: "Jesus the Suffering Servant." },
  { id: 42, name: "Luke", testament: "nt", chapters: 24, author: "Luke", audience: "Gentiles", date: "c. AD 60–62", location: "Rome", purpose: "Orderly account of Jesus." },
  { id: 43, name: "John", testament: "nt", chapters: 21, author: "Apostle John", audience: "All believers", date: "c. AD 85–95", location: "Ephesus", purpose: "Believe Jesus is the Son of God." },
  { id: 44, name: "Acts", testament: "nt", chapters: 28, author: "Luke", audience: "Church", date: "c. AD 62–64", location: "Rome", purpose: "Spread of the Gospel." },
  { id: 45, name: "Romans", testament: "nt", chapters: 16, author: "Paul", audience: "Rome", date: "c. AD 57", location: "Corinth", purpose: "Justification by faith alone." },
  { id: 46, name: "1 Corinthians", testament: "nt", chapters: 16, author: "Paul", audience: "Corinth", date: "c. AD 55", location: "Ephesus", purpose: "Unity and resurrection." },
  { id: 47, name: "2 Corinthians", testament: "nt", chapters: 13, author: "Paul", audience: "Corinth", date: "c. AD 55–56", location: "Macedonia", purpose: "Strength in weakness." },
  { id: 48, name: "Galatians", testament: "nt", chapters: 6, author: "Paul", audience: "Galatia", date: "c. AD 48–49", location: "Antioch", purpose: "Gospel of grace." },
  { id: 49, name: "Ephesians", testament: "nt", chapters: 6, author: "Paul", audience: "Ephesus", date: "c. AD 60–62", location: "Rome", purpose: "Spiritual riches in Christ." },
  { id: 50, name: "Philippians", testament: "nt", chapters: 4, author: "Paul", audience: "Philippi", date: "c. AD 61", location: "Rome", purpose: "Joy in Christ." },
  { id: 51, name: "Colossians", testament: "nt", chapters: 4, author: "Paul", audience: "Colossae", date: "c. AD 60–62", location: "Rome", purpose: "Supremacy of Christ." },
  { id: 52, name: "1 Thessalonians", testament: "nt", chapters: 5, author: "Paul", audience: "Thessalonica", date: "c. AD 51", location: "Corinth", purpose: "Christ's return." },
  { id: 53, name: "2 Thessalonians", testament: "nt", chapters: 3, author: "Paul", audience: "Thessalonica", date: "c. AD 51–52", location: "Corinth", purpose: "Day of the Lord." },
  { id: 54, name: "1 Timothy", testament: "nt", chapters: 6, author: "Paul", audience: "Timothy", date: "c. AD 63–65", location: "Macedonia", purpose: "Sound doctrine." },
  { id: 55, name: "2 Timothy", testament: "nt", chapters: 4, author: "Paul", audience: "Timothy", date: "c. AD 66–67", location: "Rome", purpose: "Preach the Word." },
  { id: 56, name: "Titus", testament: "nt", chapters: 3, author: "Paul", audience: "Titus", date: "c. AD 63–65", location: "Corinth", purpose: "Church order and good works." },
  { id: 57, name: "Philemon", testament: "nt", chapters: 1, author: "Paul", audience: "Philemon", date: "c. AD 60–62", location: "Rome", purpose: "Gospel reconciliation." },
  { id: 58, name: "Hebrews", testament: "nt", chapters: 13, author: "Apostolic circle", audience: "Jewish Christians", date: "c. AD 64–68", location: "Italy", purpose: "Supremacy of Christ." },
  { id: 59, name: "James", testament: "nt", chapters: 5, author: "James", audience: "Scattered believers", date: "c. AD 45–49", location: "Jerusalem", purpose: "Living faith." },
  { id: 60, name: "1 Peter", testament: "nt", chapters: 5, author: "Peter", audience: "Asia Minor", date: "c. AD 62–64", location: "Rome", purpose: "Hope in suffering." },
  { id: 61, name: "2 Peter", testament: "nt", chapters: 3, author: "Peter", audience: "Asia Minor", date: "c. AD 65–67", location: "Rome", purpose: "Warning against false teachers." },
  { id: 62, name: "1 John", testament: "nt", chapters: 5, author: "Apostle John", audience: "Ephesus", date: "c. AD 85–95", location: "Ephesus", purpose: "Assurance of life." },
  { id: 63, name: "2 John", testament: "nt", chapters: 1, author: "Apostle John", audience: "Elect lady", date: "c. AD 85–95", location: "Ephesus", purpose: "Truth and love." },
  { id: 64, name: "3 John", testament: "nt", chapters: 1, author: "Apostle John", audience: "Gaius", date: "c. AD 85–95", location: "Ephesus", purpose: "Hospitality." },
  { id: 65, name: "Jude", testament: "nt", chapters: 1, author: "Jude", audience: "All believers", date: "c. AD 65–70", location: "Judea", purpose: "Contend for the faith." },
  { id: 66, name: "Revelation", testament: "nt", chapters: 22, author: "Apostle John", audience: "7 churches", date: "c. AD 95", location: "Patmos", purpose: "Victory of the Lamb." },
];

const INITIAL_CHURCHES = [
  {
    id: "c1",
    name: "Grace Fellowship Assembly",
    city: "Pune",
    area: "Pimple Saudagar / Ravet",
    address: "Sector 29, Ravet, Pimpri-Chinchwad, Pune",
    pastor: "Pastor Stephen Thomas",
    timing: "Sunday 9:30 AM",
    phone: "+91 98230 11223",
    pastorMessage: "Stand firm on Scripture alone. Let the Word of Christ dwell in you richly in all wisdom.",
  },
  {
    id: "c2",
    name: "Calvary Reformed Baptist Church",
    city: "Mumbai",
    area: "Bandra West",
    address: "Bandra West, Near Hill Road, Mumbai",
    pastor: "Pastor Daniel Nair",
    timing: "Sunday 10:00 AM",
    phone: "+91 98200 44556",
    pastorMessage: "Grace is not just pardon for sin—it is power for a transformed life.",
  },
  {
    id: "c3",
    name: "New Life Christian Fellowship",
    city: "Pune",
    area: "Pimple Saudagar",
    address: "Near Kunal Icon Road, Pimple Saudagar, Pune",
    pastor: "Pastor Joseph Mathew",
    timing: "Sunday 10:00 AM",
    phone: "+91 98500 33445",
    pastorMessage: "Seek first the kingdom of God and His righteousness.",
  },
];

function getStudyDetails(book, ch, v) {
  return {
    stephenNote: `1. Background & Context:\n${book.name} ${ch}:${v} — Author: ${book.author}, Audience: ${book.audience}, Date: ${book.date}.\n\n2. What the Verse Says:\nReveals God's sovereign grace, holiness, and redemptive purpose centered on Jesus Christ.\n\n3. Cross-References:\n• 2 Timothy 3:16–17\n• Acts 17:11\n• John 5:39`,
  };
}

function buildAskResponse(question) {
  const q = question.trim();
  return {
    question: q,
    biblicalAnswer: `Every spiritual question like "${q}" must be examined through the whole counsel of God's Word (2 Timothy 3:16–17; Acts 17:11).`,
    denominations: [
      { name: "Historic Gospel Fellowship", view: "Scripture alone is the final authority." },
      { name: "Roman Catholic", view: "Sacred Scripture with Sacred Tradition & Magisterium." },
      { name: "CNI / CSI", view: "Balances biblical teaching with historic creeds." },
      { name: "Mainline Protestant", view: "Focuses on grace and scriptural reflection." },
    ],
    conclusion: `Conclusion: "${q}" should always be answered in humble submission to the Word of God.`,
  };
}

function getFallbackVerses(book, ch) {
  return [
    { verse: 1, text: `${book.name} ${ch}:1 — ${book.purpose}` },
    { verse: 2, text: `Written by ${book.author} to ${book.audience} (${book.date}).` },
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
  const [speaking, setSpeaking] = useState(false);
  const [copied, setCopied] = useState(false);
  const [studyOpen, setStudyOpen] = useState(false);
  const [noteOpen, setNoteOpen] = useState(false);
  const [noteText, setNoteText] = useState("");
  const [noteSaved, setNoteSaved] = useState(false);

  const [askInput, setAskInput] = useState("");
  const [askHistory, setAskHistory] = useState([]);
  const [churchSearch, setChurchSearch] = useState("");

  const currentLang = LANGS.find((l) => l.id === lang) ?? LANGS[0];
  const book = BOOKS.find((b) => b.id === bookId) ?? BOOKS[0];
  const verses = chapterVerses.length > 0 ? chapterVerses : getFallbackVerses(book, ch);
  const activeVerse = verses.find((v) => v.verse === selectedV) ?? verses[0];
  const verseKey = `${lang}:${bookId}:${ch}:${activeVerse?.verse ?? 1}`;
  const isBookmarked = bookmarks.some((b) => b.id === verseKey);
  const study = getStudyDetails(book, ch, activeVerse?.verse ?? 1);

  const filteredChurches = INITIAL_CHURCHES.filter((c) => {
    const q = churchSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      c.name.toLowerCase().includes(q) ||
      c.city.toLowerCase().includes(q) ||
      c.area.toLowerCase().includes(q) ||
      c.address.toLowerCase().includes(q)
    );
  });

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoadingVerses(true);
      try {
        const res = await fetch(`https://bible-api.com/${encodeURIComponent(`${book.name} ${ch}`)}?translation=kjv`);
        const data = await res.json();
        if (!cancelled && Array.isArray(data.verses) && data.verses.length > 0) {
          setChapterVerses(data.verses.map((v) => ({ verse: v.verse, text: (v.text || "").trim() })));
        }
      } catch {
        if (!cancelled) setChapterVerses(getFallbackVerses(book, ch));
      } finally {
        if (!cancelled) setLoadingVerses(false);
      }
    }
    void load();
    return () => { cancelled = true; };
  }, [book.id, book.name, ch]);

  useEffect(() => {
    setNoteText(notes[verseKey] ?? "");
  }, [verseKey, notes]);

  function handleSpeak() {
    if (!("speechSynthesis" in window)) return;
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    const u = new SpeechSynthesisUtterance(`${book.name} ${ch}. ` + verses.map((v) => v.text).join(" "));
    u.lang = currentLang.speech;
    u.onend = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(u);
  }

  function handleBookmark() {
    const item = { id: verseKey, bookName: book.name, ch, v: activeVerse.verse, text: activeVerse.text };
    setBookmarks((prev) => (isBookmarked ? prev.filter((b) => b.id !== verseKey) : [item, ...prev]));
  }

  function handleShare() {
    navigator.clipboard?.writeText(`${book.name} ${ch}:${activeVerse.verse}\n${activeVerse.text}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  function handleSaveNote() {
    setNotes((prev) => ({ ...prev, [verseKey]: noteText.trim() }));
    setNoteSaved(true);
    setTimeout(() => { setNoteSaved(false); setNoteOpen(false); }, 700);
  }

  const bg = night ? "bg-slate-950 text-slate-100" : "bg-stone-50 text-stone-900";
  const surface = night ? "bg-slate-900 border-slate-800" : "bg-white border-stone-200";
  const muted = night ? "text-slate-400" : "text-stone-500";

  return (
    <div className={`mx-auto flex min-h-screen max-w-md flex-col ${bg} shadow-xl`}>
      <header className={`sticky top-0 z-20 flex items-center justify-between border-b px-3 py-2.5 ${surface}`}>
        <div>
          <h1 className="font-serif text-lg font-semibold leading-tight">The Word</h1>
          <p className="flex items-center gap-1 text-[10px] text-amber-600"><Cloud className="size-3" /> Live · 66 Books</p>
        </div>
        <div className="flex items-center gap-1.5">
          <button type="button" onClick={() => setLangMenu((v) => !v)} className={`rounded-full border px-2.5 py-1 text-xs ${surface}`}>{currentLang.id.toUpperCase()}</button>
          <button type="button" onClick={() => setNight((n) => !n)} className={`rounded-full border px-2.5 py-1 text-xs ${surface}`}>{night ? "Day" : "Night"}</button>
        </div>
        {langMenu && (
          <div className={`absolute right-3 top-12 z-30 w-36 overflow-hidden rounded-xl border shadow-lg ${surface}`}>
            {LANGS.map((l) => (
              <button key={l.id} type="button" onClick={() => { setLang(l.id); setLangMenu(false); }} className={`block w-full px-3 py-2 text-left text-xs ${l.id === lang ? "bg-amber-500/15 font-semibold" : ""}`}>{l.label}</button>
            ))}
          </div>
        )}
      </header>

      <main className="flex-1 px-3 py-3 pb-24">
        {tab === "read" && (
          <div className="space-y-3">
            <div className="flex gap-1.5">
              <button type="button" onClick={() => { setSide("ot"); setView("books"); }} className={`flex-1 rounded-full border py-1.5 text-xs font-medium ${book.testament === "ot" ? "border-amber-500 bg-amber-500/15" : surface}`}>Old Testament (39)</button>
              <button type="button" onClick={() => { setSide("nt"); setView("books"); }} className={`flex-1 rounded-full border py-1.5 text-xs font-medium ${book.testament === "nt" ? "border-amber-500 bg-amber-500/15" : surface}`}>New Testament (27)</button>
            </div>

            <div className="flex items-center justify-between">
              <button type="button" onClick={() => setView("chapters")} className="font-serif text-lg font-semibold text-amber-700 dark:text-amber-500">{book.name} {ch}:{selectedV}</button>
              <div className="flex gap-1">
                <button type="button" onClick={handleSpeak} className={`rounded-full border p-1.5 ${surface}`}>{speaking ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}</button>
                <button type="button" onClick={() => ch > 1 && setCh(ch - 1)} className={`rounded-full border p-1.5 ${surface}`}><ChevronLeft className="size-4" /></button>
                <button type="button" onClick={() => ch < book.chapters && setCh(ch + 1)} className={`rounded-full border p-1.5 ${surface}`}><ChevronRight className="size-4" /></button>
              </div>
            </div>

            {view === "books" ? (
              <div className="grid grid-cols-2 gap-1.5">
                {BOOKS.filter((b) => b.testament === side).map((b) => (
                  <button key={b.id} type="button" onClick={() => { setBookId(b.id); setCh(1); setSelectedV(1); setView("chapters"); }} className={`flex items-center justify-between rounded-xl border px-3 py-2 text-xs ${b.id === bookId ? "border-amber-500 bg-amber-500/15 font-semibold" : surface}`}>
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
                {loadingVerses && <p className={`text-center text-xs ${muted}`}>Loading {book.name} {ch}...</p>}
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
              <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-2">
                <div className={`w-full max-w-md space-y-2 rounded-2xl border p-4 text-xs shadow-2xl ${surface}`}>
                  <div className="flex items-center justify-between border-b pb-2">
                    <p className="font-serif text-base font-semibold text-amber-600">{book.name} {ch}:{activeVerse.verse}</p>
                    <button type="button" onClick={() => setStudyOpen(false)}><X className="size-4" /></button>
                  </div>
                  <p className="whitespace-pre-line leading-relaxed">{study.stephenNote}</p>
                </div>
              </div>
            )}

            {noteOpen && (
              <div className={`rounded-2xl border p-3 ${surface}`}>
                <textarea value={noteText} onChange={(e) => setNoteText(e.target.value)} rows={3} placeholder="Write your reflection..." className={`w-full rounded-xl border p-2 text-xs outline-none ${surface}`} />
                <div className="mt-2 flex justify-end gap-2">
                  <button type="button" onClick={() => setNoteOpen(false)} className={`rounded-full border px-3 py-1 text-xs ${surface}`}>Cancel</button>
                  <button type="button" onClick={handleSaveNote} className="rounded-full bg-amber-600 px-3 py-1 text-xs font-medium text-white">{noteSaved ? "Saved" : "Save"}</button>
                </div>
              </div>
            )}
          </div>
        )}

        {tab === "ask" && (
          <div className="space-y-3">
            <form onSubmit={(e) => { e.preventDefault(); if (!askInput.trim()) return; setAskHistory((p) => [buildAskResponse(askInput), ...p]); setAskInput(""); }} className="flex gap-1.5">
              <input value={askInput} onChange={(e) => setAskInput(e.target.value)} placeholder="Ask any biblical question..." className={`flex-1 rounded-full border px-3 py-2 text-xs outline-none ${surface}`} />
              <button type="submit" className="rounded-full bg-amber-600 px-3.5 text-white"><Send className="size-4" /></button>
            </form>
            {askHistory.map((item, i) => (
              <div key={i} className={`space-y-2 rounded-2xl border p-3 text-xs ${surface}`}>
                <p className="font-semibold text-amber-600">Q: {item.question}</p>
                <p>{item.biblicalAnswer}</p>
                <div className="space-y-1 border-t pt-2">
                  {item.denominations.map((d) => (
                    <p key={d.name}><span className="font-semibold">{d.name}:</span> {d.view}</p>
                  ))}
                </div>
                <p className="rounded-lg bg-amber-500/10 p-2 font-medium">{item.conclusion}</p>
              </div>
            ))}
          </div>
        )}

        {tab === "live" && (
          <div className="space-y-2">
            <div className={`flex items-center justify-between rounded-2xl border p-3 text-xs ${surface}`}>
              <div>
                <p className="font-semibold">Sunday Worship Live</p>
                <p className={`text-[10px] ${muted}`}>Grace Fellowship Assembly · 9:30 AM</p>
              </div>
              <span className="rounded-full bg-red-600 px-2.5 py-1 text-[10px] font-semibold text-white">LIVE</span>
            </div>
            <div className={`flex items-center justify-between rounded-2xl border p-3 text-xs ${surface}`}>
              <div>
                <p className="font-semibold">Evening Bible Study</p>
                <p className={`text-[10px] ${muted}`}>Calvary Church · Today 7:00 PM</p>
              </div>
              <span className="rounded-full bg-amber-600 px-2.5 py-1 text-[10px] font-semibold text-white">Join</span>
            </div>
          </div>
        )}

        {tab === "church" && (
          <div className="space-y-3">
            <div className="relative">
              <Search className={`pointer-events-none absolute left-3 top-2.5 size-4 ${muted}`} />
              <input value={churchSearch} onChange={(e) => setChurchSearch(e.target.value)} placeholder="Search nearby church, area or city..." className={`w-full rounded-full border py-2 pl-9 pr-3 text-xs outline-none ${surface}`} />
            </div>
            {filteredChurches.map((c) => (
              <div key={c.id} className={`space-y-1.5 rounded-2xl border p-3 text-xs ${surface}`}>
                <p className="font-serif text-sm font-semibold">{c.name}</p>
                <p className={`flex items-center gap-1 text-[11px] ${muted}`}><MapPin className="size-3.5 text-amber-600" /> {c.address}</p>
                <p className={`flex items-center gap-1 text-[11px] ${muted}`}><Clock className="size-3.5 text-amber-600" /> {c.timing}</p>
                <p className={`flex items-center gap-1 text-[11px] ${muted}`}><Phone className="size-3.5 text-amber-600" /> {c.phone}</p>
                <p className="rounded-xl bg-amber-500/10 p-2 text-[11px]">{c.pastorMessage}</p>
              </div>
            ))}
          </div>
        )}

        {tab === "more" && (
          <div className={`space-y-2 rounded-2xl border p-3 text-xs ${surface}`}>
            <p className="font-semibold text-amber-600">Bookmarks ({bookmarks.length})</p>
            {bookmarks.length === 0 ? (
              <p className={muted}>No bookmarks yet.</p>
            ) : (
              bookmarks.map((b) => <p key={b.id} className={muted}>{b.bookName} {b.ch}:{b.v} — {b.text}</p>)
            )}
          </div>
        )}
      </main>

      <nav className={`fixed bottom-0 left-1/2 z-30 grid w-full max-w-md -translate-x-1/2 grid-cols-5 border-t ${surface} shadow-lg`}>
        {TABS.map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button key={t.id} type="button" onClick={() => setTab(t.id)} className={`flex flex-col items-center justify-center gap-0.5 py-2.5 text-[10px] ${active ? "font-semibold text-amber-600" : muted}`}>
              <Icon className="size-5" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
```
