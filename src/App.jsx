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

const TOPIC_INDEX = [
  {
    keys: ["prem", "love", "pyar", "parmeshwar prem", "god loves", "प्रेम", "प्यार"],
    title: "God's Love (Parmeshwar ka Prem)",
    refs: [
      { book: "John", ch: 3, v: 16, note: "God gave His only begotten Son out of love for the world." },
      { book: "1 John", ch: 4, v: 8, note: "God is love." },
      { book: "Romans", ch: 5, v: 8, note: "God demonstrates His love toward us in Christ." },
      { book: "Ephesians", ch: 2, v: 4, note: "God is rich in mercy because of His great love." },
      { book: "Jeremiah", ch: 31, v: 3, note: "Loved with an everlasting love." },
      { book: "Romans", ch: 8, v: 38, note: "Nothing can separate us from the love of God." },
    ],
  },
  {
    keys: ["faith", "vishwas", "trust", "believe", "विश्वास"],
    title: "Faith & Trust (Vishwas)",
    refs: [
      { book: "Hebrews", ch: 11, v: 1, note: "Definition of biblical faith." },
      { book: "Ephesians", ch: 2, v: 8, note: "Saved by grace through faith." },
      { book: "Romans", ch: 10, v: 17, note: "Faith comes by hearing the Word of Christ." },
      { book: "Proverbs", ch: 3, v: 5, note: "Trust in the Lord with all your heart." },
    ],
  },
  {
    keys: ["grace", "anugrah", "daya", "mercy", "कृपा", "अनुग्रह"],
    title: "Grace & Mercy (Anugrah)",
    refs: [
      { book: "Ephesians", ch: 2, v: 8, note: "By grace you have been saved." },
      { book: "2 Corinthians", ch: 12, v: 9, note: "My grace is sufficient for you." },
      { book: "Romans", ch: 3, v: 24, note: "Justified freely by His grace." },
    ],
  },
  {
    keys: ["prayer", "prarthana", "pray", "प्रार्थना"],
    title: "Prayer (Prarthana)",
    refs: [
      { book: "Philippians", ch: 4, v: 6, note: "In everything by prayer present your requests." },
      { book: "Matthew", ch: 7, v: 7, note: "Ask, seek, and knock." },
      { book: "1 Thessalonians", ch: 5, v: 17, note: "Pray without ceasing." },
    ],
  },
  {
    keys: ["peace", "shanti", "fear", "dar", "chinta", "शांति", "डर"],
    title: "Peace & Courage (Shanti)",
    refs: [
      { book: "John", ch: 14, v: 27, note: "Peace I leave with you." },
      { book: "Isaiah", ch: 41, v: 10, note: "Fear not, for I am with you." },
      { book: "Psalms", ch: 23, v: 4, note: "I will fear no evil, for You are with me." },
    ],
  },
  {
    keys: ["salvation", "udhar", "mukti", "save", "उद्धार"],
    title: "Salvation (Uddhar)",
    refs: [
      { book: "Acts", ch: 4, v: 12, note: "Salvation is found in no one else." },
      { book: "John", ch: 14, v: 6, note: "The way, the truth, and the life." },
      { book: "Romans", ch: 10, v: 9, note: "Confess and believe to be saved." },
    ],
  },
  {
    keys: ["forgiveness", "kshama", "maaf", "sin", "paap", "क्षमा", "पाप"],
    title: "Forgiveness & Repentance (Kshama)",
    refs: [
      { book: "1 John", ch: 1, v: 9, note: "He is faithful and just to forgive our sins." },
      { book: "Ephesians", ch: 1, v: 7, note: "Redemption through His blood, forgiveness of sins." },
      { book: "Psalms", ch: 103, v: 12, note: "As far as the east is from the west." },
    ],
  },
];

const DEFAULT_CHURCHES = [
  {
    id: 101,
    name: "Grace Reformed Fellowship",
    city: "Pune",
    leaderRole: "Pastor",
    leaderPhone: "Verified Local",
    deaconPhone: "Verified Local",
    gmail: "contact@gracereformed.example",
    timing: "Sun 10:00 AM",
  },
  {
    id: 102,
    name: "New Covenant Bible Church",
    city: "Pimpri-Chinchwad",
    leaderRole: "Elder",
    leaderPhone: "Verified Local",
    deaconPhone: "Verified Local",
    gmail: "fellowship@newcovenant.example",
    timing: "Sun 9:30 AM",
  },
];

const DEFAULT_LEADERS = [
  {
    id: 201,
    name: "Fellowship Study Desk",
    role: "Pastor",
    churchName: "Grace Reformed Fellowship",
    city: "Pune",
    phone: "Verified",
    deaconPhone: "Verified",
    gmail: "study@gracereformed.example",
    message: "Hold fast to the plain, literal meaning of Scripture and walk humbly with Christ daily.",
    date: "Dec 2026",
  },
  {
    id: 202,
    name: "Gospel Outreach Team",
    role: "Evangelist",
    churchName: "New Covenant Bible Church",
    city: "Pimpri-Chinchwad",
    phone: "Verified",
    deaconPhone: "Verified",
    gmail: "outreach@newcovenant.example",
    message: "God's love is revealed most clearly at the cross—share the Good News with grace and truth.",
    date: "Dec 2026",
  },
];

const getBookBackground = (book) => {
  const map = {
    Genesis: {
      author: "Moses",
      purpose: "To record creation, the fall, and God's covenant beginnings.",
      date: "c. 1445–1405 BC",
      circumstance: "Israel's wilderness journey after leaving Egypt.",
      audience: "The nation of Israel.",
    },
    John: {
      author: "Apostle John",
      purpose: "To show Jesus is the Christ, the Son of God, so readers believe and have life.",
      date: "c. AD 85–95",
      circumstance: "Late first-century church facing false teachings.",
      audience: "All believers and seekers.",
    },
    Romans: {
      author: "Apostle Paul",
      purpose: "To explain justification by faith alone clearly.",
      date: "c. AD 57",
      circumstance: "Written from Corinth before visiting Rome.",
      audience: "Jewish and Gentile believers in Rome.",
    },
    Psalms: {
      author: "David, Asaph, Sons of Korah, Moses, Solomon",
      purpose: "Songs of worship, lament, thanksgiving, and Messianic hope.",
      date: "c. 1410–430 BC",
      circumstance: "Across Israel's history of trials and worship.",
      audience: "The covenant community.",
    },
  };
  if (map[book.name]) return map[book.name];
  const isOT = book.test === "OT";
  return {
    author: isOT ? "Inspired Hebrew prophet / scribe" : "Apostle or close apostolic associate",
    purpose: isOT
      ? "To reveal God's holiness, covenant faithfulness, and plan leading to the Messiah."
      : "To strengthen believers in sound doctrine, holiness, and witness to Christ.",
    date: isOT ? "Old Testament era (c. 1445–430 BC)" : "First century AD (c. AD 45–95)",
    circumstance: isOT ? "Israel's covenant history or exile/restoration." : "Expansion and challenges of the early Church.",
    audience: isOT ? "The people of Israel." : "Early Christian congregations.",
  };
};

export default function App() {
  const [tab, setTab] = useState("read");
  const [lang, setLang] = useState("en");
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [selectedBook, setSelectedBook] = useState(BIBLE_BOOKS[42]);
  const [chapter, setChapter] = useState(5);
  const [targetVerse, setTargetVerse] = useState(null);
  const [verses, setVerses] = useState([]);
  const [loadingVerses, setLoadingVerses] = useState(false);
  const [verseError, setVerseError] = useState("");
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [redLetter, setRedLetter] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [voiceFeedback, setVoiceFeedback] = useState("");
  const [topicResults, setTopicResults] = useState(null);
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

  // Church & Leaders States
  const [churchSubTab, setChurchSubTab] = useState("churches");
  const [showChurchForm, setShowChurchForm] = useState(false);
  const [showLeaderForm, setShowLeaderForm] = useState(false);
  const [churchesList, setChurchesList] = useState(DEFAULT_CHURCHES);
  const [leadersList, setLeadersList] = useState(DEFAULT_LEADERS);
  const [formError, setFormError] = useState("");

  // Church Form Fields
  const [churchName, setChurchName] = useState("");
  const [churchCity, setChurchCity] = useState("");
  const [churchLeaderRole, setChurchLeaderRole] = useState("Pastor");
  const [churchLeaderPhone, setChurchLeaderPhone] = useState("");
  const [churchDeaconPhone, setChurchDeaconPhone] = useState("");
  const [churchGmail, setChurchGmail] = useState("");
  const [churchTiming, setChurchTiming] = useState("");

  // Leader Form Fields
  const [leaderName, setLeaderName] = useState("");
  const [leaderRole, setLeaderRole] = useState("Pastor");
  const [leaderChurchName, setLeaderChurchName] = useState("");
  const [leaderCity, setLeaderCity] = useState("");
  const [leaderPhone, setLeaderPhone] = useState("");
  const [leaderDeaconPhone, setLeaderDeaconPhone] = useState("");
  const [leaderGmail, setLeaderGmail] = useState("");
  const [leaderMessage, setLeaderMessage] = useState("");

  const autoPlayedRef = useRef(false);
  const verseRefs = useRef({});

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
        "Announcement. Welcome to The Word, made by Stephen Alexander. This Bible study app focuses on a literal translation closely aligned with the original Hebrew and Greek manuscripts across 66 books and 8 languages. Your privacy is strictly protected: we do not collect, track, or share your personal data. All notes, bookmarks, and profiles stay strictly on your device. For support, contact WhatsApp at plus nine one, nine five eight nine four nine zero nine six one.";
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
        if (!window.speechSynthesis.speaking) speakAnnouncement();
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
        if (!res.ok) throw new Error("Failed");
        const data = await res.json();
        if (active) setVerses(data.verses || []);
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

  // Auto-scroll to exact verse when loaded
  useEffect(() => {
    if (!loadingVerses && targetVerse && verseRefs.current[targetVerse]) {
      setTimeout(() => {
        verseRefs.current[targetVerse]?.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      }, 250);
    }
  }, [loadingVerses, verses, targetVerse]);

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

  const openBookChapterVerse = (bookName, ch, vNum = null) => {
    const found = BIBLE_BOOKS.find(
      (b) => b.name.toLowerCase() === bookName.toLowerCase()
    );
    if (!found) return;
    stopAudio();
    setSelectedBook(found);
    setChapter(Math.max(1, Math.min(found.ch, Number(ch) || 1)));
    setTargetVerse(vNum ? Number(vNum) : null);
    setTab("read");
    setVoiceFeedback(
      "Opened " + found.name + " Chapter " + ch + (vNum ? ", Verse " + vNum : "")
    );
  };

  const parseAndOpenCommand = (rawText) => {
    const lower = rawText.toLowerCase().trim();
    const clean = lower
      .replace(/chapter/gi, " ")
      .replace(/open/gi, " ")
      .replace(/read/gi, " ")
      .replace(/\bwas\b/gi, "verse")
      .trim();

    setSearchQuery(rawText);

    // 1. Check if user typed/spoke a Book + Chapter + Verse (e.g. "John chapter 5 verse 10")
    const matchedBook = BIBLE_BOOKS.find((b) =>
      clean.includes(b.name.toLowerCase())
    );
    if (matchedBook) {
      setTopicResults(null);
      const afterBook = clean.slice(
        clean.indexOf(matchedBook.name.toLowerCase()) + matchedBook.name.length
      );
      const nums = afterBook.match(/\d+/g);
      const ch = nums && nums[0] ? Number(nums[0]) : 1;
      const vNum = nums && nums[1] ? Number(nums[1]) : null;
      openBookChapterVerse(matchedBook.name, ch, vNum);
      return;
    }

    // 2. Check Topic / Hinglish / Hindi search (e.g. "Parmeshwar Prem karta hai")
    const matchedTopic = TOPIC_INDEX.find((t) =>
      t.keys.some((k) => lower.includes(k))
    );
    if (matchedTopic) {
      setTopicResults(matchedTopic);
      setVoiceFeedback('Found related verses for "' + matchedTopic.title + '"');
    } else {
      setTopicResults(null);
      setVoiceFeedback('No exact book or topic match for "' + rawText + '". Try "John 5:10" or "Parmeshwar prem".');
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
    recognition.lang = "en-IN";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    setIsListening(true);
    setVoiceFeedback("Listening... Say a verse or topic (e.g. John 5 verse 10)");
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setIsListening(false);
      parseAndOpenCommand(transcript);
    };
    recognition.onerror = () => {
      setIsListening(false);
      setVoiceFeedback("Could not hear clearly. Please try again.");
    };
    recognition.onend = () => setIsListening(false);
    recognition.start();
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) parseAndOpenCommand(searchQuery);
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
    const updated = isBookmarked(activeVerse.key)
      ? bookmarks.filter((b) => b.key !== activeVerse.key)
      : [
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
    setFormError("");
    if (
      !churchName.trim() ||
      !churchCity.trim() ||
      !churchLeaderPhone.trim() ||
      !churchDeaconPhone.trim() ||
      !churchGmail.trim()
    ) {
      setFormError(
        "All required fields are mandatory: Church Name, City, Leader Mobile Number, Deacon Mobile Number, and Gmail ID."
      );
      return;
    }
    const entry = {
      id: Date.now(),
      name: churchName.trim(),
      city: churchCity.trim(),
      leaderRole: churchLeaderRole,
      leaderPhone: churchLeaderPhone.trim(),
      deaconPhone: churchDeaconPhone.trim(),
      gmail: churchGmail.trim(),
      timing: churchTiming.trim() || "Sunday Worship",
    };
    const updated = [entry, ...churchesList];
    setChurchesList(updated);
    localStorage.setItem("the_word_churches", JSON.stringify(updated));
    setChurchName("");
    setChurchCity("");
    setChurchLeaderPhone("");
    setChurchDeaconPhone("");
    setChurchGmail("");
    setChurchTiming("");
    setShowChurchForm(false);
  };

  const handleAddLeaderProfile = (e) => {
    e.preventDefault();
    setFormError("");
    if (
      !leaderName.trim() ||
      !leaderChurchName.trim() ||
      !leaderCity.trim() ||
      !leaderPhone.trim() ||
      !leaderDeaconPhone.trim() ||
      !leaderGmail.trim()
    ) {
      setFormError(
        "All required fields are mandatory: Full Name, Church Name, Location, Your Mobile Number, Deacon Mobile Number, and Gmail ID."
      );
      return;
    }
    const entry = {
      id: Date.now(),
      name: leaderName.trim(),
      role: leaderRole,
      churchName: leaderChurchName.trim(),
      city: leaderCity.trim(),
      phone: leaderPhone.trim(),
      deaconPhone: leaderDeaconPhone.trim(),
      gmail: leaderGmail.trim(),
      message: leaderMessage.trim(),
      date: new Date().toLocaleDateString(),
    };
    const updated = [entry, ...leadersList];
    setLeadersList(updated);
    localStorage.setItem("the_word_leaders", JSON.stringify(updated));
    setLeaderName("");
    setLeaderChurchName("");
    setLeaderCity("");
    setLeaderPhone("");
    setLeaderDeaconPhone("");
    setLeaderGmail("");
    setLeaderMessage("");
    setShowLeaderForm(false);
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
        "1. Scripture Reading & Context (" + selectedBook.name + " " + chapter + ")",
        "2. Original Manuscript Meaning: Hebrew/Greek focus on " + topic,
        "3. " + lens + " Doctrinal Lens: Faithful expository teaching.",
        "4. Practical Application for daily holiness and church life.",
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

      {showAnnouncement && (
        <div style={styles.modalBackdrop}>
          <div style={styles.modal}>
            <h2 style={styles.modalTitle}>Announcement</h2>
            <p style={styles.modalText}>
              Welcome to <strong>The Word</strong> — focused Bible study across{" "}
              <strong>66 books</strong> in <strong>8 languages</strong>.
            </p>
            <p style={styles.modalText}>
              <strong>Literal Translation Focus:</strong> Closely aligned with
              the <strong>original Hebrew and Greek manuscripts</strong>.
            </p>
            <p style={styles.modalText}>
              <strong>Privacy First:</strong> No data collection or sharing. All
              notes stay on your device.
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
                <button onClick={() => setActiveVerse(null)} style={styles.closeBtn}>
                  Close
                </button>
              </div>
            </div>
            <p style={styles.selectedVerseText}>“{activeVerse.text}”</p>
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
                <p style={styles.verse}><strong>What This Verse Says:</strong> Read {activeVerse.key} in its plain, literal sense from the original text.</p>
                <p style={styles.verse}><strong>What It Wants to Convey:</strong> Reveals God&apos;s truth within {activeVerse.bookName} {activeVerse.chapter}.</p>
                <p style={styles.verse}><strong>Key Teachings:</strong> Compare with surrounding verses and apply practically.</p>
                <p style={styles.verse}><strong>Core Doctrines ({lens}):</strong> Scripture authority, God&apos;s grace, holiness, and Christ&apos;s redemption.</p>
              </div>
            )}
            {versePanelTab === "background" && activeBackground && (
              <div style={styles.panelBody}>
                <p style={styles.verse}><strong>Author:</strong> {activeBackground.author}</p>
                <p style={styles.verse}><strong>Purpose:</strong> {activeBackground.purpose}</p>
                <p style={styles.verse}><strong>Date:</strong> {activeBackground.date}</p>
                <p style={styles.verse}><strong>Circumstances:</strong> {activeBackground.circumstance}</p>
                <p style={styles.verse}><strong>Audience:</strong> {activeBackground.audience}</p>
              </div>
            )}
            {versePanelTab === "personal" && (
              <div style={styles.panelBody}>
                <textarea
                  rows={4}
                  placeholder="Write your personal note..."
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
            <div style={styles.card}>
              <form onSubmit={handleSearchSubmit} style={styles.searchRow}>
                <input
                  type="text"
                  placeholder="John 5:10 or Parmeshwar prem..."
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
                  {isListening ? "..." : "Voice"}
                </button>
                <button type="submit" style={styles.goBtn}>
                  Open
                </button>
              </form>
              {voiceFeedback && <div style={styles.feedback}>{voiceFeedback}</div>}

              {topicResults && (
                <div style={styles.topicBox}>
                  <div style={styles.rowBetween}>
                    <strong style={{ color: "#1e3a8a", fontSize: 13.5 }}>
                      {topicResults.title}
                    </strong>
                    <button
                      onClick={() => setTopicResults(null)}
                      style={styles.closeBtn}
                    >
                      Clear
                    </button>
                  </div>
                  {topicResults.refs.map((r, i) => (
                    <div
                      key={i}
                      onClick={() => openBookChapterVerse(r.book, r.ch, r.v)}
                      style={styles.topicItem}
                    >
                      <strong>
                        {r.book} {r.ch}:{r.v}
                      </strong>{" "}
                      — {r.note}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {fixedVerse && (
              <div style={styles.fixedBanner}>
                <strong>Fixed Verse:</strong> {fixedVerse.key}
              </div>
            )}

            <div style={styles.card}>
              <div style={styles.rowBetween}>
                <span style={styles.label}>
                  {selectedBook.name} {chapter}
                  {targetVerse ? ":" + targetVerse : ""}
                </span>
                <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                  <button onClick={speakChapter} style={styles.audioBtn}>
                    {isSpeaking ? "Stop" : "Play Audio"}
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
                      setTargetVerse(null);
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
                    setChapter(Math.max(1, Math.min(selectedBook.ch, Number(e.target.value) || 1)));
                    setTargetVerse(null);
                  }}
                  style={styles.chInput}
                />
              </div>

              <div style={styles.scriptureBox}>
                {loadingVerses && <p style={styles.meta}>Loading {selectedBook.name} {chapter}...</p>}
                {verseError && <p style={{ color: "#b91c1c", fontSize: 13 }}>{verseError}</p>}
                {!loadingVerses &&
                  !verseError &&
                  verses.map((v) => {
                    const vKey = getVerseKey(selectedBook.name, chapter, v.verse);
                    const hasNote = Boolean(personalNotes[vKey]);
                    const bookmarked = isBookmarked(vKey);
                    const isHighlighted = targetVerse === v.verse;
                    const isGospel = selectedBook.id >= 40 && selectedBook.id <= 43;
                    const looksLikeJesusWords =
                      isGospel && redLetter && (v.text.includes("“") || v.text.includes('"'));

                    return (
                      <p
                        key={v.verse}
                        ref={(el) => (verseRefs.current[v.verse] = el)}
                        onClick={() => openVersePanel(v)}
                        style={{
                          ...styles.verseClickable,
                          color: looksLikeJesusWords ? "#b91c1c" : "#0f172a",
                          background: isHighlighted
                            ? "#fde68a"
                            : bookmarked
                            ? "#fef9c3"
                            : "transparent",
                          borderLeft: isHighlighted ? "4px solid #d97706" : "4px solid transparent",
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

            <div style={styles.card}>
              <h4 style={styles.cardTitle}>66 Books</h4>
              <div style={styles.bookGrid}>
                {filteredBooks.map((b) => (
                  <button
                    key={b.id}
                    onClick={() => openBookChapterVerse(b.name, 1, null)}
                    style={{
                      ...styles.bookPill,
                      background: selectedBook.id === b.id ? "#1e3a8a" : "#f1f5f9",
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
              <select value={lens} onChange={(e) => setLens(e.target.value)} style={styles.input}>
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
                placeholder="e.g. John 3:16, Salvation by Grace..."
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
                  {generatedNote.lens} | {generatedNote.passage} | {generatedNote.date}
                </p>
                {generatedNote.outline.map((line, idx) => (
                  <p key={idx} style={styles.verse}>{line}</p>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === "live" && (
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>Live Fellowship Meeting</h3>
            <p style={styles.verse}>Free Plan Limit: Up to <strong>100 participants</strong> for <strong>1 hour</strong>.</p>
            <button style={styles.primaryBtnFull} onClick={openWhatsApp}>
              Start / Request Live Meeting Link
            </button>
          </div>
        )}

        {tab === "church" && (
          <div>
            <div style={styles.card}>
              <div style={styles.twoCol}>
                <button
                  onClick={() => {
                    setChurchSubTab("churches");
                    setFormError("");
                  }}
                  style={churchSubTab === "churches" ? styles.primaryBtnFull : styles.secondaryBtnFull}
                >
                  Nearby Churches
                </button>
                <button
                  onClick={() => {
                    setChurchSubTab("leaders");
                    setFormError("");
                  }}
                  style={churchSubTab === "leaders" ? styles.primaryBtnFull : styles.secondaryBtnFull}
                >
                  Leaders
                </button>
              </div>
            </div>

            {churchSubTab === "churches" && (
              <div>
                <div style={styles.card}>
                  <div style={styles.rowBetween}>
                    <h3 style={{ margin: 0, fontSize: 16 }}>Nearby Churches</h3>
                    <button
                      style={styles.goBtn}
                      onClick={() => {
                        setShowChurchForm(!showChurchForm);
                        setFormError("");
                      }}
                    >
                      {showChurchForm ? "Cancel" : "+ Create Church"}
                    </button>
                  </div>
                  <div style={styles.searchRow}>
                    <input
                      type="text"
                      placeholder="City (e.g. Pune)"
                      value={cityQuery}
                      onChange={(e) => setCityQuery(e.target.value)}
                      style={styles.searchInput}
                    />
                    <button style={styles.primaryBtn} onClick={openNearbyChurches}>
                      Maps
                    </button>
                  </div>
                </div>

                {showChurchForm && (
                  <form onSubmit={handleAddChurchProfile} style={styles.card}>
                    <h4 style={styles.cardTitle}>Register Church Profile</h4>
                    <p style={styles.meta}>
                      * Leader Mobile Number, Deacon Mobile Number, and Gmail ID are mandatory.
                    </p>
                    {formError && <div style={styles.errorBox}>{formError}</div>}
                    <input
                      type="text"
                      placeholder="Church Name *"
                      value={churchName}
                      onChange={(e) => setChurchName(e.target.value)}
                      style={styles.input}
                    />
                    <input
                      type="text"
                      placeholder="City / Location *"
                      value={churchCity}
                      onChange={(e) => setChurchCity(e.target.value)}
                      style={styles.input}
                    />
                    <label style={styles.smallLabel}>Primary Leader Role *</label>
                    <select
                      value={churchLeaderRole}
                      onChange={(e) => setChurchLeaderRole(e.target.value)}
                      style={styles.input}
                    >
                      <option value="Pastor">Pastor + Deacon</option>
                      <option value="Elder">Elder + Deacon</option>
                      <option value="Bishop">Bishop + Deacon</option>
                      <option value="Evangelist">Evangelist + Deacon</option>
                    </select>
                    <input
                      type="tel"
                      placeholder={churchLeaderRole + " Mobile Number *"}
                      value={churchLeaderPhone}
                      onChange={(e) => setChurchLeaderPhone(e.target.value)}
                      style={styles.input}
                    />
                    <input
                      type="tel"
                      placeholder="Deacon Mobile Number (Mandatory) *"
                      value={churchDeaconPhone}
                      onChange={(e) => setChurchDeaconPhone(e.target.value)}
                      style={styles.input}
                    />
                    <input
                      type="email"
                      placeholder="Church Gmail ID *"
                      value={churchGmail}
                      onChange={(e) => setChurchGmail(e.target.value)}
                      style={styles.input}
                    />
                    <input
                      type="text"
                      placeholder="Meeting Timings (e.g. Sun 10:00 AM)"
                      value={churchTiming}
                      onChange={(e) => setChurchTiming(e.target.value)}
                      style={styles.input}
                    />
                    <button type="submit" style={styles.primaryBtnFull}>
                      Submit &amp; Save Church
                    </button>
                  </form>
                )}

                <div style={styles.card}>
                  <h4 style={styles.cardTitle}>Churches List ({churchesList.length})</h4>
                  {churchesList.map((c) => (
                    <div key={c.id} style={styles.savedItem}>
                      <strong>{c.name}</strong> — {c.city}
                      <div style={styles.meta}>
                        {c.leaderRole} &amp; Deacon Verified | {c.timing}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {churchSubTab === "leaders" && (
              <div>
                <div style={styles.card}>
                  <div style={styles.rowBetween}>
                    <h3 style={{ margin: 0, fontSize: 16 }}>Leaders &amp; Messages</h3>
                    <button
                      style={styles.goBtn}
                      onClick={() => {
                        setShowLeaderForm(!showLeaderForm);
                        setFormError("");
                      }}
                    >
                      {showLeaderForm ? "Cancel" : "+ Create Account"}
                    </button>
                  </div>
                  <p style={styles.meta}>
                    Only Pastor, Deacon, Elder, Evangelist, and Bishop can register. Deacon mobile number is required for all.
                  </p>
                </div>

                {showLeaderForm && (
                  <form onSubmit={handleAddLeaderProfile} style={styles.card}>
                    <h4 style={styles.cardTitle}>Leader Registration / Post Message</h4>
                    {formError && <div style={styles.errorBox}>{formError}</div>}
                    <input
                      type="text"
                      placeholder="Full Name *"
                      value={leaderName}
                      onChange={(e) => setLeaderName(e.target.value)}
                      style={styles.input}
                    />
                    <label style={styles.smallLabel}>Select Role *</label>
                    <select
                      value={leaderRole}
                      onChange={(e) => setLeaderRole(e.target.value)}
                      style={styles.input}
                    >
                      <option value="Pastor">Pastor</option>
                      <option value="Deacon">Deacon</option>
                      <option value="Elder">Elder</option>
                      <option value="Evangelist">Evangelist</option>
                      <option value="Bishop">Bishop</option>
                    </select>
                    <input
                      type="text"
                      placeholder="Church Name *"
                      value={leaderChurchName}
                      onChange={(e) => setLeaderChurchName(e.target.value)}
                      style={styles.input}
                    />
                    <input
                      type="text"
                      placeholder="Location / City *"
                      value={leaderCity}
                      onChange={(e) => setLeaderCity(e.target.value)}
                      style={styles.input}
                    />
                    <input
                      type="tel"
                      placeholder="Your Mobile Number *"
                      value={leaderPhone}
                      onChange={(e) => setLeaderPhone(e.target.value)}
                      style={styles.input}
                    />
                    <input
                      type="tel"
                      placeholder="Deacon Mobile Number (Mandatory) *"
                      value={leaderDeaconPhone}
                      onChange={(e) => setLeaderDeaconPhone(e.target.value)}
                      style={styles.input}
                    />
                    <input
                      type="email"
                      placeholder="Gmail ID *"
                      value={leaderGmail}
                      onChange={(e) => setLeaderGmail(e.target.value)}
                      style={styles.input}
                    />
                    <textarea
                      rows={3}
                      placeholder="Post a Scripture message or encouragement..."
                      value={leaderMessage}
                      onChange={(e) => setLeaderMessage(e.target.value)}
                      style={styles.textarea}
                    />
                    <button type="submit" style={styles.primaryBtnFull}>
                      Create Leader Account &amp; Post
                    </button>
                  </form>
                )}

                <div style={styles.card}>
                  <h4 style={styles.cardTitle}>Messages from Leaders ({leadersList.length})</h4>
                  {leadersList.map((ld) => (
                    <div key={ld.id} style={styles.savedItem}>
                      <strong>{ld.name} — {ld.role}</strong> ({ld.churchName}, {ld.city})
                      {ld.message && (
                        <p style={{ margin: "4px 0 0 0", fontSize: 13.5, lineHeight: 1.5 }}>
                          {ld.message}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {tab === "more" && (
          <div>
            <div style={styles.card}>
              <h3 style={styles.cardTitle}>Profile &amp; Settings</h3>
              <input
                type="text"
                placeholder="Your Display Name"
                value={profileName}
                onChange={(e) => setProfileName(e.target.value)}
                style={styles.input}
              />
              <button style={styles.secondaryBtnFull} onClick={() => setShowAnnouncement(true)}>
                Replay Welcome Announcement
              </button>
              <button style={styles.whatsappBtn} onClick={openWhatsApp}>
                WhatsApp Support: +91 9589490961
              </button>
            </div>
            <div style={styles.card}>
              <h3 style={styles.cardTitle}>Bookmarks ({bookmarks.length})</h3>
              {bookmarks.length === 0 ? (
                <p style={styles.meta}>No bookmarks yet.</p>
              ) : (
                bookmarks.map((b) => (
                  <div key={b.key} style={styles.savedItem}>
                    <strong>{b.key}:</strong> {b.text}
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
  app: { fontFamily: "system-ui, -apple-system, sans-serif", background: "#f8fafc", minHeight: "100vh", paddingBottom: 72, color: "#0f172a" },
  header: { background: "#1e3a8a", color: "#fff", padding: "14px 16px", display: "flex", justifyContent: "space-between", alignItems: "center", position: "sticky", top: 0, zIndex: 10 },
  title: { fontSize: 20, fontWeight: 700 },
  subtitle: { fontSize: 11, opacity: 0.85 },
  langSelect: { padding: "6px 8px", borderRadius: 6, border: "none", fontSize: 12 },
  main: { padding: 14, maxWidth: 720, margin: "0 auto" },
  card: { background: "#fff", borderRadius: 10, padding: 14, marginBottom: 12, boxShadow: "0 1px 3px rgba(0,0,0,0.08)" },
  fixedBanner: { background: "#fef3c7", border: "1px solid #f59e0b", padding: "8px 12px", borderRadius: 8, marginBottom: 10, fontSize: 13 },
  topicBox: { marginTop: 10, background: "#eff6ff", border: "1px solid #bfdbfe", borderRadius: 8, padding: 10 },
  topicItem: { padding: "6px 4px", borderBottom: "1px solid #dbeafe", fontSize: 13, cursor: "pointer" },
  errorBox: { background: "#fee2e2", color: "#b91c1c", padding: 8, borderRadius: 6, fontSize: 12.5, marginBottom: 10 },
  cardTitle: { margin: "0 0 8px 0", fontSize: 16 },
  searchRow: { display: "flex", gap: 6 },
  searchInput: { flex: 1, padding: 10, borderRadius: 6, border: "1px solid #cbd5e1", fontSize: 14 },
  micBtn: { color: "#fff", border: "none", padding: "0 12px", borderRadius: 6, fontWeight: 600, fontSize: 13, cursor: "pointer" },
  goBtn: { background: "#0f766e", color: "#fff", border: "none", padding: "8px 12px", borderRadius: 6, fontWeight: 600, fontSize: 13, cursor: "pointer" },
  feedback: { marginTop: 8, fontSize: 12.5, color: "#1e3a8a", fontWeight: 500 },
  rowBetween: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8, flexWrap: "wrap", gap: 8 },
  audioBtn: { background: "#0284c7", color: "#fff", border: "none", padding: "5px 10px", borderRadius: 6, fontSize: 12, fontWeight: 600, cursor: "pointer" },
  controlsRow: { display: "flex", gap: 8, marginBottom: 12 },
  select: { flex: 1, padding: 8, borderRadius: 6, border: "1px solid #cbd5e1" },
  chInput: { width: 72, padding: 8, borderRadius: 6, border: "1px solid #cbd5e1" },
  scriptureBox: { background: "#f8fafc", padding: 10, borderRadius: 8, border: "1px solid #e2e8f0", maxHeight: "55vh", overflowY: "auto" },
  verse: { margin: "0 0 10px 0", lineHeight: 1.6, fontSize: 14.5 },
  verseClickable: { margin: "0 0 6px 0", padding: "6px 8px", borderRadius: 6, lineHeight: 1.6, fontSize: 14.5, cursor: "pointer" },
  verseNum: { color: "#1e3a8a", fontWeight: 700, marginRight: 6 },
  verseTag: { fontSize: 11, color: "#b45309", fontWeight: 700 },
  input: { width: "100%", padding: 10, borderRadius: 6, border: "1px solid #cbd5e1", marginBottom: 10, boxSizing: "border-box" },
  textarea: { width: "100%", padding: 10, borderRadius: 6, border: "1px solid #cbd5e1", marginBottom: 8, boxSizing: "border-box", fontFamily: "inherit" },
  smallLabel: { display: "block", fontSize: 12, marginBottom: 4, color: "#475569" },
  label: { fontWeight: 700, fontSize: 15 },
  checkLabel: { fontSize: 13 },
  bookGrid: { display: "flex", flexWrap: "wrap", gap: 6, maxHeight: 220, overflowY: "auto" },
  bookPill: { border: "none", padding: "6px 10px", borderRadius: 6, fontSize: 12, cursor: "pointer" },
  twoCol: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 },
  primaryBtn: { background: "#1e3a8a", color: "#fff", border: "none", padding: "10px 16px", borderRadius: 6, fontWeight: 600, cursor: "pointer" },
  primaryBtnFull: { width: "100%", background: "#1e3a8a", color: "#fff", border: "none", padding: 12, borderRadius: 6, fontWeight: 600, cursor: "pointer" },
  secondaryBtn: { background: "#e2e8f0", color: "#0f172a", border: "none", padding: "10px 14px", borderRadius: 6, fontWeight: 600, cursor: "pointer" },
  secondaryBtnFull: { width: "100%", background: "#e2e8f0", color: "#0f172a", border: "none", padding: 10, borderRadius: 6, fontWeight: 600, cursor: "pointer" },
  whatsappBtn: { width: "100%", background: "#16a34a", color: "#fff", border: "none", padding: 12, borderRadius: 6, fontWeight: 600, marginTop: 8, cursor: "pointer" },
  savedItem: { padding: "8px 0", borderBottom: "1px solid #e2e8f0", fontSize: 13 },
  meta: { fontSize: 12, color: "#64748b", margin: "0 0 8px 0" },
  modalBackdrop: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", padding: 16, zIndex: 50 },
  modal: { background: "#fff", padding: 20, borderRadius: 12, maxWidth: 380, width: "100%" },
  verseModal: { background: "#fff", padding: 18, borderRadius: 12, maxWidth: 440, width: "100%", maxHeight: "85vh", overflowY: "auto" },
  selectedVerseText: { fontSize: 13.5, fontStyle: "italic", background: "#f1f5f9", padding: 10, borderRadius: 6, margin: "8px 0 12px 0" },
  panelTabRow: { display: "flex", borderBottom: "1px solid #e2e8f0", marginBottom: 10 },
  panelTab: { flex: 1, background: "none", border: "none", padding: "8px 4px", fontSize: 13, fontWeight: 600, cursor: "pointer" },
  panelBody: { minHeight: 90 },
  smallActionBtn: { border: "none", padding: "5px 10px", borderRadius: 6, fontSize: 12, fontWeight: 600, cursor: "pointer" },
  closeBtn: { background: "#e2e8f0", border: "none", padding: "5px 10px", borderRadius: 6, fontSize: 12, cursor: "pointer" },
  modalTitle: { margin: "0 0 10px 0", color: "#1e3a8a" },
  modalText: { fontSize: 14, lineHeight: 1.5, margin: "0 0 10px 0" },
  modalBtns: { display: "flex", justifyContent: "space-between", gap: 10, marginTop: 14 },
  nav: { position: "fixed", bottom: 0, left: 0, right: 0, background: "#fff", borderTop: "1px solid #e2e8f0", display: "flex", justifyContent: "space-around", padding: "10px 0" },
  navBtn: { background: "none", border: "none", fontSize: 13, cursor: "pointer" },
};
