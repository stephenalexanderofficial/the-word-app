import React, { useState, useEffect, useRef } from "react";

const LANGUAGES = [
  { code: "en", name: "English", speech: "en-US" },
  { code: "hi", name: "Hindi", speech: "hi-IN" },
  { code: "pa", name: "Punjabi", speech: "pa-IN" },
  { code: "ml", name: "Malayalam", speech: "ml-IN" },
  { code: "es", name: "Spanish", speech: "es-ES" },
  { code: "fr", name: "French", speech: "fr-FR" },
  { code: "ta", name: "Tamil", speech: "ta-IN" },
  { code: "te", name: "Telugu", speech: "te-IN" },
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

const getBookBackground = (book) => {
  const map = {
    Genesis: {
      author: "Moses (traditionally attributed)",
      purpose: "To record God's creation of the universe, the fall of mankind, and His covenant beginnings with Israel.",
      date: "c. 1445–1405 BC",
      circumstance: "Israel's wilderness journey after deliverance from Egypt.",
      audience: "The nation of Israel entering the Promised Land.",
    },
    Exodus: {
      author: "Moses",
      purpose: "To show how God redeemed Israel from slavery and established His covenant at Sinai.",
      date: "c. 1445–1405 BC",
      circumstance: "During Israel's encampment at Mount Sinai and journey through the wilderness.",
      audience: "The redeemed tribes of Israel.",
    },
    Psalms: {
      author: "David, Asaph, Sons of Korah, Solomon, Moses, and others",
      purpose: "To provide inspired songs of worship, lament, thanksgiving, and Messianic prophecy.",
      date: "c. 1410–430 BC",
      circumstance: "Across Israel's history—battles, exile, temple worship, and personal trials.",
      audience: "The covenant community of Israel and all generations of believers.",
    },
    Matthew: {
      author: "Matthew (Levi), the Apostle",
      purpose: "To prove that Jesus is the promised Messiah and King of Israel fulfilling OT prophecies.",
      date: "c. AD 50–65",
      circumstance: "Early spread of the Gospel amid Jewish religious opposition.",
      audience: "Primarily Jewish believers and seekers familiar with the Old Testament.",
    },
    Mark: {
      author: "John Mark (associated with Peter)",
      purpose: "To present Jesus as the suffering Servant and Son of God who came to give His life as a ransom.",
      date: "c. AD 55–65",
      circumstance: "Mounting persecution of Christians under the Roman Empire.",
      audience: "Roman and Gentile believers.",
    },
    Luke: {
      author: "Luke, the physician and companion of Paul",
      purpose: "To provide an orderly, historically accurate account of Jesus' life, ministry, death, and resurrection.",
      date: "c. AD 60–62",
      circumstance: "Written while the Gospel was spreading rapidly across the Gentile world.",
      audience: "Theophilus and Gentile believers seeking certainty about the faith.",
    },
    John: {
      author: "John, the Apostle",
      purpose: "To demonstrate through signs and discourses that Jesus is the Christ, the Son of God, so readers may believe and have eternal life.",
      date: "c. AD 85–95",
      circumstance: "Late first-century church facing early false teachings about Christ's nature.",
      audience: "All believers and seekers across the Roman world.",
    },
    Acts: {
      author: "Luke",
      purpose: "To record the birth and expansion of the Church by the power of the Holy Spirit from Jerusalem to Rome.",
      date: "c. AD 62–64",
      circumstance: "Apostle Paul's first Roman imprisonment.",
      audience: "Theophilus and early Christian congregations.",
    },
    Romans: {
      author: "Apostle Paul",
      purpose: "To systematically present the Gospel of justification by faith alone and its transformative power.",
      date: "c. AD 57",
      circumstance: "Written from Corinth before Paul's planned visit to Rome.",
      audience: "Jewish and Gentile Christians in the church at Rome.",
    },
    Revelation: {
      author: "John, the Apostle",
      purpose: "To reveal the ultimate victory of Christ, call churches to perseverance, and unveil God's final judgment and new creation.",
      date: "c. AD 95",
      circumstance: "John's exile on the island of Patmos during Roman persecution.",
      audience: "The seven churches of Asia Minor and the universal Church.",
    },
  };

  if (map[book.name]) return map[book.name];

  const isOT = book.test === "OT";
  return {
    author: isOT ? "Inspired Hebrew prophet / scribe of Israel" : "Apostle or close apostolic associate",
    purpose: isOT
      ? "To reveal God's holiness, covenant faithfulness, and redemptive plan pointing to the coming Messiah."
      : "To strengthen believers in sound doctrine, godly conduct, and faithful witness to Jesus Christ.",
    date: isOT ? "Old Testament era (c. 1445–430 BC)" : "First century AD (c. AD 45–95)",
    circumstance: isOT
      ? "Written during Israel's covenant history, kingdom era, or exile/restoration."
      : "Written amid the expansion of the early Church and doctrinal/practical challenges.",
    audience: isOT
      ? "The covenant people of Israel and future generations."
      : "Early Christian churches and believers in Jesus Christ.",
  };
};

export default function App() {
  const [tab, setTab] = useState("read");
  const [lang, setLang] = useState("en");
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [selectedBook, setSelectedBook] = useState(BIBLE_BOOKS[42]);
  const [chapter, setChapter] = useState(3);
  const [verses, setVerses] = useState([]);
  const [loadingVerses, setLoadingVerses] = useState(false);
  const [verseError, setVerseError] = useState("");
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [redLetter, setRedLetter] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [voiceFeedback, setVoiceFeedback] = useState("");
  const [cityQuery, setCityQuery] = useState("Pune");
  const [lens, setLens] = useState("Reformed Baptist");
  const [sermonMins, setSermonMins] = useState(20);
  const [sermonTopic, setSermonTopic] = useState("");
  const [generatedNote, setGeneratedNote] = useState(null);
  const [savedMessages, setSavedMessages] = useState([]);
  const [profileName, setProfileName] = useState("");

  // Interactive Verse Modal States
  const [activeVerse, setActiveVerse] = useState(null);
  const [versePanelTab, setVersePanelTab] = useState("stephen");
  const [personalNotes, setPersonalNotes] = useState({});
  const [noteDraft, setNoteDraft] = useState("");
  const [bookmarks, setBookmarks] = useState([]);
  const [fixedVerse, setFixedVerse] = useState(null);

  // Church & Leaders Profiles States
  const [churchSubTab, setChurchSubTab] = useState("churches");
  const [churchesList, setChurchesList] = useState([]);
  const [churchName, setChurchName] = useState("");
  const [churchCity, setChurchCity] = useState("");
  const [churchTiming, setChurchTiming] = useState("");
  const [churchContact, setChurchContact] = useState("");

  const [leadersList, setLeadersList] = useState([]);
  const [leaderName, setLeaderName] = useState("");
  const [leaderRole, setLeaderRole] = useState("Pastor");
  const [leaderCity, setLeaderCity] = useState("");
  const [leaderMessage, setLeaderMessage] = useState("");

  const autoPlayedRef = useRef(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("the_word_saved");
      if (saved) setSavedMessages(JSON.parse(saved));
      const notes = localStorage.getItem("the_word_personal_notes");
      if (notes) setPersonalNotes(JSON.parse(notes));
      const bms = localStorage.getItem("the_word_bookmarks");
      if (bms) setBookmarks(JSON.parse(bms));
      const ch = localStorage.getItem("the_word_churches");
      if (ch) setChurchesList(JSON.parse(ch));
      const ld = localStorage.getItem("the_word_leaders");
      if (ld) setLeadersList(JSON.parse(ld));
      const fv = localStorage.getItem("the_word_fixed_verse");
      if (fv) setFixedVerse(JSON.parse(fv));
    } catch (e) {
      // ignore parse errors
    }
  }, []);

  const stopAudio = () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  const speakAnnouncement = () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      stopAudio();
      const text =
        "Announcement. Welcome to The Word, made by Stephen Alexander. This Bible study app provides a literal translation closely aligned with the original Hebrew and Greek manuscripts across 66 books and 8 languages. Your privacy is strictly protected: we do not collect, track, or share your personal data. All notes, bookmarks, and profiles stay strictly on your device. For support, contact WhatsApp at plus nine one, nine five eight nine four nine zero nine six one.";
      const msg = new SpeechSynthesisUtterance(text);
      msg.lang = "en-US";
      msg.rate = 0.95;
      msg.onend = () => setIsSpeaking(false);
      setIsSpeaking(true);
      window.speechSynthesis.speak(msg);
    }
  };

  useEffect(() => {
    if (!showAnnouncement) return;

    const timer = setTimeout(() => {
      if (!autoPlayedRef.current) {
        autoPlayedRef.current = true;
        speakAnnouncement();
      }
    }, 600);

    const handleFirstInteraction = () => {
      if (showAnnouncement && typeof window !== "undefined" && "speechSynthesis" in window) {
        if (!window.speechSynthesis.speaking) {
          speakAnnouncement();
        }
      }
      window.removeEventListener("touchstart", handleFirstInteraction);
      window.removeEventListener("click", handleFirstInteraction);
    };

    window.addEventListener("touchstart", handleFirstInteraction, { once: true });
    window.addEventListener("click", handleFirstInteraction, { once: true });

    return () => {
      clearTimeout(timer);
      window.removeEventListener("touchstart", handleFirstInteraction);
      window.removeEventListener("click", handleFirstInteraction);
    };
  }, [showAnnouncement]);

  useEffect(() => {
    let active = true;
    const fetchChapter = async () => {
      setLoadingVerses(true);
      setVerseError("");
      try {
        const ref = encodeURIComponent(selectedBook.name + " " + chapter);
        const res = await fetch("https://bible-api.com/" + ref);
        if (!res.ok) throw new Error("Failed to load chapter");
        const data = await res.json();
        if (active) {
          setVerses(data.verses || []);
        }
      } catch (err) {
        if (active) {
          setVerseError("Please check your internet connection and try again.");
          setVerses([]);
        }
      } finally {
        if (active) setLoadingVerses(false);
      }
    };
    fetchChapter();
    return () => {
      active = false;
    };
  }, [selectedBook, chapter]);

  const speakChapter = () => {
    if (verses.length === 0) return;
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      if (isSpeaking) {
        stopAudio();
        return;
      }
      stopAudio();
      const langObj = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0];
      const fullText =
        selectedBook.name +
        " Chapter " +
        chapter +
        ". " +
        verses.map((v) => "Verse " + v.verse + ". " + v.text).join(" ");
      const msg = new SpeechSynthesisUtterance(fullText);
      msg.lang = langObj.speech;
      msg.rate = 0.92;
      msg.onend = () => setIsSpeaking(false);
      setIsSpeaking(true);
      window.speechSynthesis.speak(msg);
    }
  };

  const getVerseKey = (bookName, ch, vNum) => bookName + " " + ch + ":" + vNum;

  const openVersePanel = (v) => {
    const key = getVerseKey(selectedBook.name, chapter, v.verse);
    setActiveVerse({
      book: selectedBook,
      bookName: selectedBook.name,
      testament: selectedBook.test,
      chapter,
      verse: v.verse,
      text: v.text,
      key,
    });
    setNoteDraft(personalNotes[key] || "");
    setVersePanelTab("stephen");
  };

  const savePersonalNote = () => {
    if (!activeVerse) return;
    const updated = { ...personalNotes, [activeVerse.key]: noteDraft };
    setPersonalNotes(updated);
    localStorage.setItem("the_word_personal_notes", JSON.stringify(updated));
  };

  const isBookmarked = (key) => bookmarks.some((b) => b.key === key);

  const toggleBookmark = () => {
    if (!activeVerse) return;
    let updated;
    if (isBookmarked(activeVerse.key)) {
      updated = bookmarks.filter((b) => b.key !== activeVerse.key);
    } else {
      updated = [
        {
          key: activeVerse.key,
          book: activeVerse.bookName,
          chapter: activeVerse.chapter,
          verse: activeVerse.verse,
          text: activeVerse.text,
          date: new Date().toLocaleDateString(),
        },
        ...bookmarks,
      ];
    }
    setBookmarks(updated);
    localStorage.setItem("the_word_bookmarks", JSON.stringify(updated));
  };

  const fixVerseForMessage = () => {
    if (!activeVerse) return;
    const fv = {
      key: activeVerse.key,
      text: activeVerse.text,
      date: new Date().toLocaleDateString(),
    };
    setFixedVerse(fv);
    localStorage.setItem("the_word_fixed_verse", JSON.stringify(fv));
    setSermonTopic(activeVerse.key + " — " + activeVerse.text.slice(0, 80));
    setActiveVerse(null);
    setTab("ask");
  };

  const handleAddChurchProfile = (e) => {
    e.preventDefault();
    if (!churchName.trim()) return;
    const entry = {
      id: Date.now(),
      name: churchName.trim(),
      city: churchCity.trim() || "Unspecified",
      timing: churchTiming.trim() || "Sunday Worship",
      contact: churchContact.trim(),
    };
    const updated = [entry, ...churchesList];
    setChurchesList(updated);
    localStorage.setItem("the_word_churches", JSON.stringify(updated));
    setChurchName("");
    setChurchCity("");
    setChurchTiming("");
    setChurchContact("");
  };

  const handleAddLeaderProfile = (e) => {
    e.preventDefault();
    if (!leaderName.trim()) return;
    const entry = {
      id: Date.now(),
      name: leaderName.trim(),
      role: leaderRole,
      city: leaderCity.trim() || "Unspecified",
      message: leaderMessage.trim(),
      date: new Date().toLocaleDateString(),
    };
    const updated = [entry, ...leadersList];
    setLeadersList(updated);
    localStorage.setItem("the_word_leaders", JSON.stringify(updated));
    setLeaderName("");
    setLeaderCity("");
    setLeaderMessage("");
  };

  const parseAndOpenCommand = (rawText) => {
    const clean = rawText
      .toLowerCase()
      .replace(/chapter/gi, " ")
      .replace(/open/gi, " ")
      .replace(/read/gi, " ")
      .replace(/was/gi, "verse")
      .trim();

    setSearchQuery(rawText);

    const matchedBook = BIBLE_BOOKS.find((b) =>
      clean.includes(b.name.toLowerCase())
    );

    if (matchedBook) {
      const numMatch = clean.match(/(\d+)/);
      const targetChapter = numMatch
        ? Math.max(1, Math.min(matchedBook.ch, Number(numMatch[1])))
        : 1;
      stopAudio();
      setSelectedBook(matchedBook);
      setChapter(targetChapter);
      setTab("read");
      setVoiceFeedback("Opened " + matchedBook.name + " Chapter " + targetChapter);
    } else {
      setVoiceFeedback('Searching for "' + rawText + '"');
    }
  };

  const handleVoiceSearch = () => {
    const SpeechRecognition =
      typeof window !== "undefined" &&
      (window.SpeechRecognition || window.webkitSpeechRecognition);

    if (!SpeechRecognition) {
      setVoiceFeedback("Voice recognition is not supported on this browser.");
      return;
    }

    stopAudio();
    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    setIsListening(true);
    setVoiceFeedback("Listening... Say a book and chapter (e.g. John 3)");

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setIsListening(false);
      parseAndOpenCommand(transcript);
    };

    recognition.onerror = () => {
      setIsListening(false);
      setVoiceFeedback("Could not hear clearly. Please try again.");
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      parseAndOpenCommand(searchQuery);
    }
  };

  const handleGenerateSermon = (e) => {
    e.preventDefault();
    const topic = sermonTopic.trim() || "Grace and Truth";
    const newNote = {
      id: Date.now(),
      topic,
      lens,
      duration: sermonMins + " min",
      passage: selectedBook.name + " " + chapter,
      date: new Date().toLocaleDateString(),
      outline: [
        "1. Scripture Reading & Context (" + selectedBook.name + " " + chapter + "): Read the verse aloud in its literal historical context.",
        "2. Original Manuscript Meaning: Examine key Hebrew/Greek words and how they point directly to Christ.",
        "3. " + lens + " Doctrinal Lens: Explain the clear biblical teaching faithfully without compromise.",
        "4. Practical Application: 3 actionable steps for daily holiness, prayer, and love for the church.",
        "5. Closing Prayer & Reflection: Invite listeners to respond in repentance and faith.",
      ],
    };
    setGeneratedNote(newNote);
    const updated = [newNote, ...savedMessages];
    setSavedMessages(updated);
    localStorage.setItem("the_word_saved", JSON.stringify(updated));
  };

  const filteredBooks = BIBLE_BOOKS.filter((b) =>
    b.name.toLowerCase().includes(searchQuery.toLowerCase().replace(/\d+/g, "").trim())
  );

  const openWhatsApp = () => {
    window.open(
      "https://wa.me/919589490961?text=Hello%20Stephen,%20I%20am%20using%20The%20Word%20app.",
      "_blank"
    );
  };

  const openNearbyChurches = () => {
    const q = encodeURIComponent("Churches near " + (cityQuery.trim() || "me"));
    window.open("https://www.google.com/maps/search/" + q, "_blank");
  };

  const openLeadersSearch = () => {
    const q = encodeURIComponent(
      "Reformed Baptist Brethren Bible Church Pastors Leaders near " + (cityQuery.trim() || "me")
    );
    window.open("https://www.google.com/maps/search/" + q, "_blank");
  };

  const activeBackground = activeVerse ? getBookBackground(activeVerse.book) : null;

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

      {/* Welcome Announcement Modal */}
      {showAnnouncement && (
        <div style={styles.modalBackdrop}>
          <div style={styles.modal}>
            <h2 style={styles.modalTitle}>Announcement</h2>
            <p style={styles.modalText}>
              Welcome to <strong>The Word</strong> — designed for clean, focused
              Bible study across <strong>66 books (OT &amp; NT)</strong> in{" "}
              <strong>8 languages</strong>.
            </p>
            <p style={styles.modalText}>
              <strong>Literal Translation Focus:</strong> This app emphasizes a
              faithful, literal translation approach closely aligned with the{" "}
              <strong>original Hebrew and Greek manuscripts</strong>.
            </p>
            <p style={styles.modalText}>
              <strong>Privacy First:</strong> We do not collect, track, or share
              your personal data. All notes, bookmarks, and profiles stay
              strictly on your device.
            </p>
            <p style={styles.modalText}>
              <strong>WhatsApp Support:</strong> +91 9589490961
            </p>
            <div style={styles.modalBtns}>
              <button style={styles.secondaryBtn} onClick={speakAnnouncement}>
                Replay Audio
              </button>
              <button
                style={styles.primaryBtn}
                onClick={() => {
                  stopAudio();
                  setShowAnnouncement(false);
                }}
              >
                Enter App
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Interactive Verse Study Modal */}
      {activeVerse && (
        <div style={styles.modalBackdrop} onClick={() => setActiveVerse(null)}>
          <div style={styles.verseModal} onClick={(e) => e.stopPropagation()}>
            <div style={styles.rowBetween}>
              <h3 style={{ margin: 0, color: "#1e3a8a" }}>{activeVerse.key}</h3>
              <div style={{ display: "flex", gap: 6 }}>
                <button
                  onClick={toggleBookmark}
                  style={{
                    ...styles.smallActionBtn,
                    background: isBookmarked(activeVerse.key) ? "#ca8a04" : "#e2e8f0",
                    color: isBookmarked(activeVerse.key) ? "#fff" : "#0f172a",
                  }}
                >
                  {isBookmarked(activeVerse.key) ? "Bookmarked" : "Bookmark"}
                </button>
                <button
                  onClick={() => setActiveVerse(null)}
                  style={styles.closeBtn}
                >
                  Close
                </button>
              </div>
            </div>

            <p style={styles.selectedVerseText}>“{activeVerse.text}”</p>

            {/* Panel Tabs */}
            <div style={styles.panelTabRow}>
              <button
                onClick={() => setVersePanelTab("stephen")}
                style={{
                  ...styles.panelTab,
                  borderBottom: versePanelTab === "stephen" ? "2px solid #1e3a8a" : "2px solid transparent",
                  color: versePanelTab === "stephen" ? "#1e3a8a" : "#64748b",
                }}
              >
                Stephen Note
              </button>
              <button
                onClick={() => setVersePanelTab("background")}
                style={{
                  ...styles.panelTab,
                  borderBottom: versePanelTab === "background" ? "2px solid #1e3a8a" : "2px solid transparent",
                  color: versePanelTab === "background" ? "#1e3a8a" : "#64748b",
                }}
              >
                Background
              </button>
              <button
                onClick={() => setVersePanelTab("personal")}
                style={{
                  ...styles.panelTab,
                  borderBottom: versePanelTab === "personal" ? "2px solid #1e3a8a" : "2px solid transparent",
                  color: versePanelTab === "personal" ? "#1e3a8a" : "#64748b",
                }}
              >
                Personal Note
              </button>
            </div>

            {versePanelTab === "stephen" && (
              <div style={styles.panelBody}>
                <p style={styles.verse}>
                  <strong>What This Verse Says:</strong> {activeVerse.key}{" "}
                  speaks directly in its plain, literal sense from the{" "}
                  {activeVerse.testament === "OT" ? "Hebrew" : "Greek"} text.
                  Read carefully what God is declaring or commanding here.
                </p>
                <p style={styles.verse}>
                  <strong>What It Wants to Convey:</strong> This passage reveals
                  God&apos;s truth inside the flow of {activeVerse.bookName}{" "}
                  {activeVerse.chapter}, calling the reader to clear faith,
                  humility, and obedience.
                </p>
                <p style={styles.verse}>
                  <strong>Key Teachings:</strong> Anchor your understanding in
                  the surrounding verses, compare with cross-references across
                  Scripture, and apply the message practically to daily life.
                </p>
                <p style={styles.verse}>
                  <strong>Core Doctrines ({lens} Lens):</strong> Upholds the
                  authority of Scripture, God&apos;s sovereign grace, holiness,
                  and redemption accomplished in Jesus Christ.
                </p>
              </div>
            )}

            {versePanelTab === "background" && activeBackground && (
              <div style={styles.panelBody}>
                <p style={styles.verse}>
                  <strong>Author (Who wrote it):</strong> {activeBackground.author}
                </p>
                <p style={styles.verse}>
                  <strong>Purpose (Why it was written):</strong>{" "}
                  {activeBackground.purpose}
                </p>
                <p style={styles.verse}>
                  <strong>Time / Date (When it was written):</strong>{" "}
                  {activeBackground.date}
                </p>
                <p style={styles.verse}>
                  <strong>Circumstances:</strong> {activeBackground.circumstance}
                </p>
                <p style={styles.verse}>
                  <strong>Audience (For whom it was written):</strong>{" "}
                  {activeBackground.audience}
                </p>
              </div>
            )}

            {versePanelTab === "personal" && (
              <div style={styles.panelBody}>
                <textarea
                  rows={4}
                  placeholder="Write your personal note or prayer for this verse..."
                  value={noteDraft}
                  onChange={(e) => setNoteDraft(e.target.value)}
                  style={styles.textarea}
                />
                <button style={styles.primaryBtnFull} onClick={savePersonalNote}>
                  Save Personal Note
                </button>
              </div>
            )}

            <button
              style={{ ...styles.goBtn, width: "100%", padding: 11, marginTop: 10 }}
              onClick={fixVerseForMessage}
            >
              Fix Verse &amp; Prepare Message on {activeVerse.key}
            </button>
          </div>
        </div>
      )}

      <main style={styles.main}>
        {tab === "read" && (
          <div>
            {/* Search & Voice Command Bar */}
            <div style={styles.card}>
              <form onSubmit={handleSearchSubmit} style={styles.searchRow}>
                <input
                  type="text"
                  placeholder="Type or speak (e.g. John 3, Psalms 23)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={styles.searchInput}
                />
                <button
                  type="button"
                  onClick={handleVoiceSearch}
                  style={{
                    ...styles.micBtn,
                    background: isListening ? "#dc2626" : "#1e3a8a",
                  }}
                >
                  {isListening ? "Listening..." : "Voice"}
                </button>
                <button type="submit" style={styles.goBtn}>
                  Open
                </button>
              </form>
              {voiceFeedback && <div style={styles.feedback}>{voiceFeedback}</div>}
            </div>

            {fixedVerse && (
              <div style={styles.fixedBanner}>
                <strong>Fixed Verse:</strong> {fixedVerse.key} —{" "}
                {fixedVerse.text.slice(0, 70)}...
              </div>
            )}

            {/* Active Chapter Reader */}
            <div style={styles.card}>
              <div style={styles.rowBetween}>
                <span style={styles.label}>
                  {selectedBook.name} {chapter}
                </span>
                <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                  <button onClick={speakChapter} style={styles.audioBtn}>
                    {isSpeaking ? "Stop Audio" : "Play Audio"}
                  </button>
                  <label style={styles.checkLabel}>
                    <input
                      type="checkbox"
                      checked={redLetter}
                      onChange={(e) => setRedLetter(e.target.checked)}
                    />{" "}
                    Red-Letter
                  </label>
                </div>
              </div>
              <div style={styles.tipText}>
                Tap any verse for Stephen Note, Background, Personal Note, Bookmark, or to Fix Verse for a Message.
              </div>

              <div style={styles.controlsRow}>
                <select
                  value={selectedBook.id}
                  onChange={(e) => {
                    const found = BIBLE_BOOKS.find(
                      (b) => b.id === Number(e.target.value)
                    );
                    if (found) {
                      stopAudio();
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
                  onChange={(e) => {
                    stopAudio();
                    setChapter(
                      Math.max(1, Math.min(selectedBook.ch, Number(e.target.value) || 1))
                    );
                  }}
                  style={styles.chInput}
                />
              </div>

              <div style={styles.scriptureBox}>
                {loadingVerses && (
                  <p style={styles.meta}>
                    Loading {selectedBook.name} {chapter}...
                  </p>
                )}
                {verseError && (
                  <p style={{ color: "#b91c1c", fontSize: 13 }}>{verseError}</p>
                )}
                {!loadingVerses &&
                  !verseError &&
                  verses.map((v) => {
                    const vKey = getVerseKey(selectedBook.name, chapter, v.verse);
                    const hasNote = Boolean(personalNotes[vKey]);
                    const bookmarked = isBookmarked(vKey);
                    const isGospel = selectedBook.id >= 40 && selectedBook.id <= 43;
                    const looksLikeJesusWords =
                      isGospel &&
                      redLetter &&
                      (v.text.includes("“") || v.text.includes('"'));

                    return (
                      <p
                        key={v.verse}
                        onClick={() => openVersePanel(v)}
                        style={{
                          ...styles.verseClickable,
                          color: looksLikeJesusWords ? "#b91c1c" : "#0f172a",
                          background: bookmarked ? "#fef9c3" : "transparent",
                        }}
                      >
                        <span style={styles.verseNum}>{v.verse}</span>
                        {v.text}
                        {(bookmarked || hasNote) && (
                          <span style={styles.verseTag}>
                            {bookmarked ? " ★" : ""}
                            {hasNote ? " [Note]" : ""}
                          </span>
                        )}
                      </p>
                    );
                  })}
              </div>
            </div>

            {/* 66 Books Quick Grid */}
            <div style={styles.card}>
              <h4 style={styles.cardTitle}>66 Books (Old &amp; New Testament)</h4>
              <div style={styles.bookGrid}>
                {filteredBooks.map((b) => (
                  <button
                    key={b.id}
                    onClick={() => {
                      stopAudio();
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
              <h3 style={styles.cardTitle}>Study &amp; Sermon Generator</h3>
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

              <label style={styles.smallLabel}>Duration (5–60 Minutes)</label>
              <input
                type="number"
                min={5}
                max={60}
                value={sermonMins}
                onChange={(e) => setSermonMins(Number(e.target.value) || 15)}
                style={styles.input}
              />

              <label style={styles.smallLabel}>Verse, Topic, or Question</label>
              <input
                type="text"
                placeholder="e.g. John 3:16, Salvation by Grace, Prayer..."
                value={sermonTopic}
                onChange={(e) => setSermonTopic(e.target.value)}
                style={styles.input}
              />
              <button type="submit" style={styles.primaryBtnFull}>
                Generate Sermon &amp; Study Notes
              </button>
            </form>

            {generatedNote && (
              <div style={styles.card}>
                <h4 style={styles.cardTitle}>
                  {generatedNote.topic} ({generatedNote.duration})
                </h4>
                <p style={styles.meta}>
                  {generatedNote.lens} | {generatedNote.passage} |{" "}
                  {generatedNote.date}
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
              Host or join Bible study sessions and prayer meetings safely with
              full privacy.
            </p>
            <button style={styles.primaryBtnFull} onClick={openWhatsApp}>
              Start / Request Live Meeting Link
            </button>
          </div>
        )}

        {tab === "church" && (
          <div>
            {/* Sub-tab switch between Nearby Churches and Leaders */}
            <div style={styles.card}>
              <div style={styles.twoCol}>
                <button
                  onClick={() => setChurchSubTab("churches")}
                  style={
                    churchSubTab === "churches"
                      ? styles.primaryBtnFull
                      : styles.secondaryBtnFull
                  }
                >
                  Nearby Churches
                </button>
                <button
                  onClick={() => setChurchSubTab("leaders")}
                  style={
                    churchSubTab === "leaders"
                      ? styles.primaryBtnFull
                      : styles.secondaryBtnFull
                  }
                >
                  Leaders
                </button>
              </div>
            </div>

            {churchSubTab === "churches" && (
              <div>
                <div style={styles.card}>
                  <h3 style={styles.cardTitle}>Find Nearby Churches (Google Maps)</h3>
                  <input
                    type="text"
                    placeholder="Enter city or area (e.g. Pune)"
                    value={cityQuery}
                    onChange={(e) => setCityQuery(e.target.value)}
                    style={styles.input}
                  />
                  <button style={styles.primaryBtnFull} onClick={openNearbyChurches}>
                    Search Churches on Maps
                  </button>
                </div>

                <form onSubmit={handleAddChurchProfile} style={styles.card}>
                  <h3 style={styles.cardTitle}>Create / Add Church Profile</h3>
                  <input
                    type="text"
                    placeholder="Church Name"
                    value={churchName}
                    onChange={(e) => setChurchName(e.target.value)}
                    style={styles.input}
                  />
                  <input
                    type="text"
                    placeholder="City / Area"
                    value={churchCity}
                    onChange={(e) => setChurchCity(e.target.value)}
                    style={styles.input}
                  />
                  <input
                    type="text"
                    placeholder="Meeting Timings (e.g. Sun 10:00 AM)"
                    value={churchTiming}
                    onChange={(e) => setChurchTiming(e.target.value)}
                    style={styles.input}
                  />
                  <input
                    type="text"
                    placeholder="Contact Number or Email"
                    value={churchContact}
                    onChange={(e) => setChurchContact(e.target.value)}
                    style={styles.input}
                  />
                  <button type="submit" style={styles.primaryBtnFull}>
                    Save Church Profile
                  </button>
                </form>

                <div style={styles.card}>
                  <h4 style={styles.cardTitle}>
                    Saved Church Profiles ({churchesList.length})
                  </h4>
                  {churchesList.length === 0 ? (
                    <p style={styles.meta}>No church profiles added yet.</p>
                  ) : (
                    churchesList.map((c) => (
                      <div key={c.id} style={styles.savedItem}>
                        <strong>{c.name}</strong> ({c.city})
                        <div style={styles.meta}>
                          {c.timing} {c.contact ? " | " + c.contact : ""}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {churchSubTab === "leaders" && (
              <div>
                <div style={styles.card}>
                  <h3 style={styles.cardTitle}>Find Church Leaders (Google Maps)</h3>
                  <input
                    type="text"
                    placeholder="Enter city or area (e.g. Pune)"
                    value={cityQuery}
                    onChange={(e) => setCityQuery(e.target.value)}
                    style={styles.input}
                  />
                  <button style={styles.primaryBtnFull} onClick={openLeadersSearch}>
                    Search Leaders on Maps
                  </button>
                </div>

                <form onSubmit={handleAddLeaderProfile} style={styles.card}>
                  <h3 style={styles.cardTitle}>Create Leader Profile / Post Message</h3>
                  <input
                    type="text"
                    placeholder="Full Name"
                    value={leaderName}
                    onChange={(e) => setLeaderName(e.target.value)}
                    style={styles.input}
                  />
                  <label style={styles.smallLabel}>Role / Office</label>
                  <select
                    value={leaderRole}
                    onChange={(e) => setLeaderRole(e.target.value)}
                    style={styles.input}
                  >
                    <option value="Pastor">Pastor</option>
                    <option value="Evangelist">Evangelist</option>
                    <option value="Deacon">Deacon</option>
                    <option value="Bishop">Bishop</option>
                    <option value="Elder">Elder</option>
                  </select>
                  <input
                    type="text"
                    placeholder="City / Church Fellowship"
                    value={leaderCity}
                    onChange={(e) => setLeaderCity(e.target.value)}
                    style={styles.input}
                  />
                  <textarea
                    rows={3}
                    placeholder="Share a Scripture message, encouragement, or teaching note..."
                    value={leaderMessage}
                    onChange={(e) => setLeaderMessage(e.target.value)}
                    style={styles.textarea}
                  />
                  <button type="submit" style={styles.primaryBtnFull}>
                    Save Leader Profile &amp; Message
                  </button>
                </form>

                <div style={styles.card}>
                  <h4 style={styles.cardTitle}>
                    Leader Profiles &amp; Messages ({leadersList.length})
                  </h4>
                  {leadersList.length === 0 ? (
                    <p style={styles.meta}>No leader profiles added yet.</p>
                  ) : (
                    leadersList.map((ld) => (
                      <div key={ld.id} style={styles.savedItem}>
                        <strong>
                          {ld.name} — {ld.role}
                        </strong>{" "}
                        ({ld.city})
                        {ld.message && (
                          <p style={{ margin: "4px 0 0 0", fontSize: 13 }}>
                            {ld.message}
                          </p>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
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
                Bookmarks ({bookmarks.length})
              </h3>
              {bookmarks.length === 0 ? (
                <p style={styles.meta}>No bookmarked verses yet.</p>
              ) : (
                bookmarks.map((b) => (
                  <div key={b.key} style={styles.savedItem}>
                    <strong>{b.key}:</strong> {b.text}
                  </div>
                ))
              )}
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
  fixedBanner: {
    background: "#fef3c7",
    border: "1px solid #f59e0b",
    padding: "10px 12px",
    borderRadius: 8,
    marginBottom: 12,
    fontSize: 13,
  },
  cardTitle: { margin: "0 0 8px 0", fontSize: 16 },
  tipText: { fontSize: 12, color: "#475569", marginBottom: 10 },
  searchRow: { display: "flex", gap: 6 },
  searchInput: {
    flex: 1,
    padding: 10,
    borderRadius: 6,
    border: "1px solid #cbd5e1",
    fontSize: 14,
  },
  micBtn: {
    color: "#fff",
    border: "none",
    padding: "0 12px",
    borderRadius: 6,
    fontWeight: 600,
    fontSize: 13,
    cursor: "pointer",
  },
  goBtn: {
    background: "#0f766e",
    color: "#fff",
    border: "none",
    padding: "0 14px",
    borderRadius: 6,
    fontWeight: 600,
    fontSize: 13,
    cursor: "pointer",
  },
  feedback: { marginTop: 8, fontSize: 12.5, color: "#1e3a8a", fontWeight: 500 },
  rowBetween: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
    flexWrap: "wrap",
    gap: 8,
  },
  audioBtn: {
    background: "#0284c7",
    color: "#fff",
    border: "none",
    padding: "5px 10px",
    borderRadius: 6,
    fontSize: 12,
    fontWeight: 600,
    cursor: "pointer",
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
    padding: 10,
    borderRadius: 8,
    border: "1px solid #e2e8f0",
    maxHeight: "55vh",
    overflowY: "auto",
  },
  verse: { margin: "0 0 10px 0", lineHeight: 1.6, fontSize: 14.5 },
  verseClickable: {
    margin: "0 0 6px 0",
    padding: "6px 8px",
    borderRadius: 6,
    lineHeight: 1.6,
    fontSize: 14.5,
    cursor: "pointer",
  },
  verseNum: { color: "#1e3a8a", fontWeight: 700, marginRight: 6 },
  verseTag: { fontSize: 11, color: "#b45309", fontWeight: 700 },
  input: {
    width: "100%",
    padding: 10,
    borderRadius: 6,
    border: "1px solid #cbd5e1",
    marginBottom: 10,
    boxSizing: "border-box",
  },
  textarea: {
    width: "100%",
    padding: 10,
    borderRadius: 6,
    border: "1px solid #cbd5e1",
    marginBottom: 8,
    boxSizing: "border-box",
    fontFamily: "inherit",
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
  verseModal: {
    background: "#fff",
    padding: 18,
    borderRadius: 12,
    maxWidth: 440,
    width: "100%",
    maxHeight: "85vh",
    overflowY: "auto",
  },
  selectedVerseText: {
    fontSize: 13.5,
    fontStyle: "italic",
    background: "#f1f5f9",
    padding: 10,
    borderRadius: 6,
    margin: "8px 0 12px 0",
  },
  panelTabRow: {
    display: "flex",
    borderBottom: "1px solid #e2e8f0",
    marginBottom: 10,
  },
  panelTab: {
    flex: 1,
    background: "none",
    border: "none",
    padding: "8px 4px",
    fontSize: 13,
    fontWeight: 600,
    cursor: "pointer",
  },
  panelBody: { minHeight: 90 },
  smallActionBtn: {
    border: "none",
    padding: "5px 10px",
    borderRadius: 6,
    fontSize: 12,
    fontWeight: 600,
    cursor: "pointer",
  },
  closeBtn: {
    background: "#e2e8f0",
    border: "none",
    padding: "5px 10px",
    borderRadius: 6,
    fontSize: 12,
    cursor: "pointer",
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
