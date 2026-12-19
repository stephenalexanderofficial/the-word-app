import React, { useState, useEffect } from "react";

const LANGUAGES = [
  { code: "en", name: "English" },
  { code: "hi", name: "हिंदी (Hindi)" },
  { code: "pa", name: "ਪੰਜਾਬੀ (Punjabi)" },
  { code: "ml", name: "മലയാളം (Malayalam)" },
  { code: "es", name: "Español (Spanish)" },
  { code: "fr", name: "Français (French)" },
  { code: "ta", name: "தமிழ் (Tamil)" },
  { code: "te", name: "తెలుగు (Telugu)" },
];

const BIBLE_BOOKS = [
  { id: 1, name: "Genesis", test: "OT", ch: 50 },
  { id: 2, name: "Exodus", test: "OT", ch: 40 },
  { id: 3, name: "Leviticus", test: "OT", ch: 27 },
  { id: 4, name: "Numbers", test: "OT", ch: 36 },
  { id: 5, name: "Deuteronomy", test: "OT", ch: 34 },
  { id: 6, name: "Joshua", test: "OT", ch: 24 },
  { id: 7, name: "Judges", test: "OT", ch: 21 },
  { id: 8, name: "Ruth", test: "OT", ch: 4 },
  { id: 9, name: "1 Samuel", test: "OT", ch: 31 },
  { id: 10, name: "2 Samuel", test: "OT", ch: 24 },
  { id: 11, name: "1 Kings", test: "OT", ch: 22 },
  { id: 12, name: "2 Kings", test: "OT", ch: 25 },
  { id: 13, name: "1 Chronicles", test: "OT", ch: 29 },
  { id: 14, name: "2 Chronicles", test: "OT", ch: 36 },
  { id: 15, name: "Ezra", test: "OT", ch: 10 },
  { id: 16, name: "Nehemiah", test: "OT", ch: 13 },
  { id: 17, name: "Esther", test: "OT", ch: 10 },
  { id: 18, name: "Job", test: "OT", ch: 42 },
  { id: 19, name: "Psalms", test: "OT", ch: 150 },
  { id: 20, name: "Proverbs", test: "OT", ch: 31 },
  { id: 21, name: "Ecclesiastes", test: "OT", ch: 12 },
  { id: 22, name: "Song of Solomon", test: "OT", ch: 8 },
  { id: 23, name: "Isaiah", test: "OT", ch: 66 },
  { id: 24, name: "Jeremiah", test: "OT", ch: 52 },
  { id: 25, name: "Lamentations", test: "OT", ch: 5 },
  { id: 26, name: "Ezekiel", test: "OT", ch: 48 },
  { id: 27, name: "Daniel", test: "OT", ch: 12 },
  { id: 28, name: "Hosea", test: "OT", ch: 14 },
  { id: 29, name: "Joel", test: "OT", ch: 3 },
  { id: 30, name: "Amos", test: "OT", ch: 9 },
  { id: 31, name: "Obadiah", test: "OT", ch: 1 },
  { id: 32, name: "Jonah", test: "OT", ch: 4 },
  { id: 33, name: "Micah", test: "OT", ch: 7 },
  { id: 34, name: "Nahum", test: "OT", ch: 3 },
  { id: 35, name: "Habakkuk", test: "OT", ch: 3 },
  { id: 36, name: "Zephaniah", test: "OT", ch: 3 },
  { id: 37, name: "Haggai", test: "OT", ch: 2 },
  { id: 38, name: "Zechariah", test: "OT", ch: 14 },
  { id: 39, name: "Malachi", test: "OT", ch: 4 },
  { id: 40, name: "Matthew", test: "NT", ch: 28 },
  { id: 41, name: "Mark", test: "NT", ch: 16 },
  { id: 42, name: "Luke", test: "NT", ch: 24 },
  { id: 43, name: "John", test: "NT", ch: 21 },
  { id: 44, name: "Acts", test: "NT", ch: 28 },
  { id: 45, name: "Romans", test: "NT", ch: 16 },
  { id: 46, name: "1 Corinthians", test: "NT", ch: 16 },
  { id: 47, name: "2 Corinthians", test: "NT", ch: 13 },
  { id: 48, name: "Galatians", test: "NT", ch: 6 },
  { id: 49, name: "Ephesians", test: "NT", ch: 6 },
  { id: 50, name: "Philippians", test: "NT", ch: 4 },
  { id: 51, name: "Colossians", test: "NT", ch: 4 },
  { id: 52, name: "1 Thessalonians", test: "NT", ch: 5 },
  { id: 53, name: "2 Thessalonians", test: "NT", ch: 3 },
  { id: 54, name: "1 Timothy", test: "NT", ch: 6 },
  { id: 55, name: "2 Timothy", test: "NT", ch: 4 },
  { id: 56, name: "Titus", test: "NT", ch: 3 },
  { id: 57, name: "Philemon", test: "NT", ch: 1 },
  { id: 58, name: "Hebrews", test: "NT", ch: 13 },
  { id: 59, name: "James", test: "NT", ch: 5 },
  { id: 60, name: "1 Peter", test: "NT", ch: 5 },
  { id: 61, name: "2 Peter", test: "NT", ch: 3 },
  { id: 62, name: "1 John", test: "NT", ch: 5 },
  { id: 63, name: "2 John", test: "NT", ch: 1 },
  { id: 64, name: "3 John", test: "NT", ch: 1 },
  { id: 65, name: "Jude", test: "NT", ch: 1 },
  { id: 66, name: "Revelation", test: "NT", ch: 22 },
];

export default function App() {
  const [tab, setTab] = useState("read");
  const [lang, setLang] = useState("en");
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [selectedBook, setSelectedBook] = useState(BIBLE_BOOKS[42]);
  const [chapter, setChapter] = useState(3);
  const [redLetter, setRedLetter] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [lens, setLens] = useState("Reformed Baptist");
  const [sermonMins, setSermonMins] = useState(15);
  const [sermonTopic, setSermonTopic] = useState("");
  const [generatedNote, setGeneratedNote] = useState(null);
  const [savedMessages, setSavedMessages] = useState([]);
  const [profileName, setProfileName] = useState("");

  const speakAnnouncement = () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const msg = new SpeechSynthesisUtterance(
        "Welcome to The Word. Made by Stephen Alexander. Your privacy is fully protected. We do not collect or share your personal data. This study app supports 66 books across 8 languages."
      );
      msg.rate = 0.95;
      window.speechSynthesis.speak(msg);
    }
  };

  useEffect(() => {
    const saved = localStorage.getItem("the_word_saved");
    if (saved) {
      try {
        setSavedMessages(JSON.parse(saved));
      } catch (e) {
        setSavedMessages([]);
      }
    }
  }, []);

  const handleGenerateSermon = (e) => {
    e.preventDefault();
    const topic = sermonTopic.trim() || "Grace and Truth";
    const newNote = {
      id: Date.now(),
      topic,
      lens,
      duration: sermonMins + " min",
      date: new Date().toLocaleDateString(),
      outline: [
        "1. Opening Scripture & Context (" + selectedBook.name + " " + chapter + ")",
        "2. Historical & Theological Lens: " + lens + " perspective on " + topic,
        "3. Gospel Application: How Christ fulfills this truth in daily walk",
        "4. Cross-References & Reflection Questions for group study",
      ],
    };
    setGeneratedNote(newNote);
    const updated = [newNote, ...savedMessages];
    setSavedMessages(updated);
    localStorage.setItem("the_word_saved", JSON.stringify(updated));
  };

  const filteredBooks = BIBLE_BOOKS.filter((b) =>
    b.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const openWhatsApp = () => {
    window.open(
      "https://wa.me/919589490961?text=Hello%20Stephen,%20I%20am%20using%20The%20Word%20app.",
      "_blank"
    );
  };

  return (
    <div style={styles.app}>
      <header style={styles.header}>
        <div>
          <div style={styles.title}>The Word</div>
          <div style={styles.subtitle}>Made by Stephen Alexander</div>
        </div>
        <select
          value={lang}
          onChange={(e) => setLang(e.target.value)}
          style={styles.langSelect}
        >
          {LANGUAGES.map((l) => (
            <option key={l.code} value={l.code}>
              {l.name}
            </option>
          ))}
        </select>
      </header>

      {showAnnouncement && (
        <div style={styles.modalBackdrop}>
          <div style={styles.modal}>
            <h2 style={styles.modalTitle}>Announcement</h2>
            <p style={styles.modalText}>
              Welcome to <strong>The Word</strong> — designed for clean, focused
              Scripture study across 66 books (Old &amp; New Testament) in 8
              languages.
            </p>
            <p style={styles.modalText}>
              <strong>Privacy First:</strong> Your data is never collected,
              sold, or shared with anyone. Notes stay strictly on your device.
            </p>
            <p style={styles.modalText}>
              <strong>Support Helpline:</strong> +91 9589490961 (WhatsApp)
            </p>
            <div style={styles.modalBtns}>
              <button style={styles.secondaryBtn} onClick={speakAnnouncement}>
                Listen Audio
              </button>
              <button
                style={styles.primaryBtn}
                onClick={() => setShowAnnouncement(false)}
              >
                Enter App
              </button>
            </div>
          </div>
        </div>
      )}

      <main style={styles.main}>
        {tab === "read" && (
          <div>
            <div style={styles.card}>
              <div style={styles.rowBetween}>
                <span style={styles.label}>
                  {selectedBook.name} — Chapter {chapter}
                </span>
                <label style={styles.checkLabel}>
                  <input
                    type="checkbox"
                    checked={redLetter}
                    onChange={(e) => setRedLetter(e.target.checked)}
                  />{" "}
                  Red-Letter
                </label>
              </div>
              <div style={styles.controlsRow}>
                <select
                  value={selectedBook.id}
                  onChange={(e) => {
                    const found = BIBLE_BOOKS.find(
                      (b) => b.id === Number(e.target.value)
                    );
                    if (found) {
                      setSelectedBook(found);
                      setChapter(1);
                    }
                  }}
                  style={styles.select}
                >
                  {BIBLE_BOOKS.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.name} ({b.test})
                    </option>
                  ))}
                </select>
                <input
                  type="number"
                  min={1}
                  max={selectedBook.ch}
                  value={chapter}
                  onChange={(e) =>
                    setChapter(
                      Math.max(1, Math.min(selectedBook.ch, Number(e.target.value) || 1))
                    )
                  }
                  style={styles.chInput}
                />
              </div>
              <div style={styles.scriptureBox}>
                <p style={styles.verse}>
                  <span style={styles.verseNum}>1</span> Study view ready for{" "}
                  <strong>
                    {selectedBook.name} {chapter}
                  </strong>{" "}
                  in <strong>{lang.toUpperCase()}</strong>. Connect your
                  preferred Bible JSON/API source to load full chapter text
                  closely aligned with Hebrew and Greek manuscripts.
                </p>
                {selectedBook.id >= 40 && selectedBook.id <= 43 && (
                  <p
                    style={{
                      ...styles.verse,
                      color: redLetter ? "#b91c1c" : "#1f2937",
                      fontWeight: redLetter ? 600 : 400,
                    }}
                  >
                    <span style={styles.verseNum}>*</span> Red-Letter styling is
                    active for the words of Jesus in the Gospels.
                  </p>
                )}
              </div>
            </div>

            <div style={styles.card}>
              <input
                type="text"
                placeholder="Search any of 66 books..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={styles.input}
              />
              <div style={styles.bookGrid}>
                {filteredBooks.map((b) => (
                  <button
                    key={b.id}
                    onClick={() => {
                      setSelectedBook(b);
                      setChapter(1);
                    }}
                    style={{
                      ...styles.bookPill,
                      background:
                        selectedBook.id === b.id ? "#1e3a8a" : "#f1f5f9",
                      color: selectedBook.id === b.id ? "#fff" : "#1e293b",
                    }}
                  >
                    {b.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === "ask" && (
          <div>
            <form onSubmit={handleGenerateSermon} style={styles.card}>
              <h3 style={styles.cardTitle}>Study &amp; Sermon Planner</h3>
              <label style={styles.smallLabel}>Theological Tradition</label>
              <select
                value={lens}
                onChange={(e) => setLens(e.target.value)}
                style={styles.input}
              >
                <option value="Reformed Baptist">Reformed Baptist</option>
                <option value="Baptist">Baptist</option>
                <option value="Brethren">Brethren</option>
              </select>

              <label style={styles.smallLabel}>Duration (Minutes)</label>
              <input
                type="number"
                min={5}
                max={60}
                value={sermonMins}
                onChange={(e) => setSermonMins(Number(e.target.value) || 15)}
                style={styles.input}
              />

              <label style={styles.smallLabel}>Topic or Question</label>
              <input
                type="text"
                placeholder="e.g. Faith, Prayer, Forgiveness..."
                value={sermonTopic}
                onChange={(e) => setSermonTopic(e.target.value)}
                style={styles.input}
              />
              <button type="submit" style={styles.primaryBtnFull}>
                Generate Study Outline
              </button>
            </form>

            {generatedNote && (
              <div style={styles.card}>
                <h4 style={styles.cardTitle}>
                  {generatedNote.topic} ({generatedNote.duration})
                </h4>
                <p style={styles.meta}>
                  Tradition: {generatedNote.lens} | Saved: {generatedNote.date}
                </p>
                {generatedNote.outline.map((line, idx) => (
                  <p key={idx} style={styles.verse}>
                    {line}
                  </p>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === "live" && (
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>Live Fellowship Meeting</h3>
            <p style={styles.verse}>
              Free Plan Limit: Up to <strong>100 participants</strong> for{" "}
              <strong>1 hour</strong> per session.
            </p>
            <p style={styles.verse}>
              Connect a WebRTC / LiveKit / Zoom meeting link below to start
              hosting your Bible study session live.
            </p>
            <button style={styles.primaryBtnFull} onClick={openWhatsApp}>
              Request Meeting Link Setup
            </button>
          </div>
        )}

        {tab === "church" && (
          <div style={styles.twoCol}>
            <div style={styles.card}>
              <h3 style={styles.cardTitle}>Nearby Churches</h3>
              <p style={styles.verse}>
                Directory slot ready for local fellowships and meeting timings.
              </p>
            </div>
            <div style={styles.card}>
              <h3 style={styles.cardTitle}>Pastors</h3>
              <p style={styles.verse}>
                Directory slot ready for verified pastors and study leaders.
              </p>
            </div>
          </div>
        )}

        {tab === "more" && (
          <div>
            <div style={styles.card}>
              <h3 style={styles.cardTitle}>Profile &amp; Settings</h3>
              <label style={styles.smallLabel}>Your Display Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                value={profileName}
                onChange={(e) => setProfileName(e.target.value)}
                style={styles.input}
              />
              <button
                style={styles.secondaryBtnFull}
                onClick={() => setShowAnnouncement(true)}
              >
                Replay Welcome Announcement
              </button>
              <button style={styles.whatsappBtn} onClick={openWhatsApp}>
                WhatsApp Support: +91 9589490961
              </button>
            </div>

            <div style={styles.card}>
              <h3 style={styles.cardTitle}>
                Saved Messages ({savedMessages.length})
              </h3>
              {savedMessages.length === 0 ? (
                <p style={styles.meta}>No saved study outlines yet.</p>
              ) : (
                savedMessages.map((m) => (
                  <div key={m.id} style={styles.savedItem}>
                    <strong>{m.topic}</strong> — {m.lens} ({m.duration})
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </main>

      <nav style={styles.nav}>
        {["read", "ask", "live", "church", "more"].map((item) => (
          <button
            key={item}
            onClick={() => setTab(item)}
            style={{
              ...styles.navBtn,
              color: tab === item ? "#1e3a8a" : "#64748b",
              fontWeight: tab === item ? 700 : 500,
            }}
          >
            {item.charAt(0).toUpperCase() + item.slice(1)}
          </button>
        ))}
      </nav>
    </div>
  );
}

const styles = {
  app: {
    fontFamily: "system-ui, -apple-system, sans-serif",
    background: "#f8fafc",
    minHeight: "100vh",
    paddingBottom: 72,
    color: "#0f172a",
  },
  header: {
    background: "#1e3a8a",
    color: "#fff",
    padding: "14px 16px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    position: "sticky",
    top: 0,
    zIndex: 10,
  },
  title: { fontSize: 20, fontWeight: 700 },
  subtitle: { fontSize: 11, opacity: 0.85 },
  langSelect: {
    padding: "6px 8px",
    borderRadius: 6,
    border: "none",
    fontSize: 12,
  },
  main: { padding: 14, maxWidth: 720, margin: "0 auto" },
  card: {
    background: "#fff",
    borderRadius: 10,
    padding: 14,
    marginBottom: 12,
    boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
  },
  cardTitle: { margin: "0 0 8px 0", fontSize: 16 },
  rowBetween: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  controlsRow: { display: "flex", gap: 8, marginBottom: 12 },
  select: {
    flex: 1,
    padding: 8,
    borderRadius: 6,
    border: "1px solid #cbd5e1",
  },
  chInput: {
    width: 72,
    padding: 8,
    borderRadius: 6,
    border: "1px solid #cbd5e1",
  },
  scriptureBox: {
    background: "#f8fafc",
    padding: 12,
    borderRadius: 8,
    border: "1px solid #e2e8f0",
  },
  verse: { margin: "0 0 8px 0", lineHeight: 1.5, fontSize: 14 },
  verseNum: { color: "#1e3a8a", fontWeight: 700, marginRight: 6 },
  input: {
    width: "100%",
    padding: 10,
    borderRadius: 6,
    border: "1px solid #cbd5e1",
    marginBottom: 10,
    boxSizing: "border-box",
  },
  smallLabel: { display: "block", fontSize: 12, marginBottom: 4, color: "#475569" },
  label: { fontWeight: 700, fontSize: 15 },
  checkLabel: { fontSize: 13 },
  bookGrid: { display: "flex", flexWrap: "wrap", gap: 6, maxHeight: 220, overflowY: "auto" },
  bookPill: {
    border: "none",
    padding: "6px 10px",
    borderRadius: 6,
    fontSize: 12,
    cursor: "pointer",
  },
  twoCol: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 },
  primaryBtn: {
    background: "#1e3a8a",
    color: "#fff",
    border: "none",
    padding: "10px 16px",
    borderRadius: 6,
    fontWeight: 600,
    cursor: "pointer",
  },
  primaryBtnFull: {
    width: "100%",
    background: "#1e3a8a",
    color: "#fff",
    border: "none",
    padding: 12,
    borderRadius: 6,
    fontWeight: 600,
    cursor: "pointer",
  },
  secondaryBtn: {
    background: "#e2e8f0",
    color: "#0f172a",
    border: "none",
    padding: "10px 14px",
    borderRadius: 6,
    fontWeight: 600,
    cursor: "pointer",
  },
  secondaryBtnFull: {
    width: "100%",
    background: "#e2e8f0",
    color: "#0f172a",
    border: "none",
    padding: 10,
    borderRadius: 6,
    fontWeight: 600,
    marginBottom: 8,
    cursor: "pointer",
  },
  whatsappBtn: {
    width: "100%",
    background: "#16a34a",
    color: "#fff",
    border: "none",
    padding: 12,
    borderRadius: 6,
    fontWeight: 600,
    cursor: "pointer",
  },
  savedItem: {
    padding: "8px 0",
    borderBottom: "1px solid #e2e8f0",
    fontSize: 13,
  },
  meta: { fontSize: 12, color: "#64748b", margin: "0 0 8px 0" },
  modalBackdrop: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.5)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
    zIndex: 50,
  },
  modal: {
    background: "#fff",
    padding: 20,
    borderRadius: 12,
    maxWidth: 380,
    width: "100%",
  },
  modalTitle: { margin: "0 0 10px 0", color: "#1e3a8a" },
  modalText: { fontSize: 14, lineHeight: 1.5, margin: "0 0 10px 0" },
  modalBtns: { display: "flex", justifyContent: "space-between", gap: 10, marginTop: 14 },
  nav: {
    position: "fixed",
    bottom: 0,
    left: 0,
    right: 0,
    background: "#fff",
    borderTop: "1px solid #e2e8f0",
    display: "flex",
    justifyContent: "space-around",
    padding: "10px 0",
  },
  navBtn: {
    background: "none",
    border: "none",
    fontSize: 13,
    cursor: "pointer",
  },
};
