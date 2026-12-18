```react
import React, { useState, useEffect, useRef } from "react";
import { initializeApp } from "firebase/app";
import { getAuth, signInAnonymously, onAuthStateChanged } from "firebase/auth";
import {
  getFirestore,
  collection,
  onSnapshot,
  addDoc,
  setDoc,
  doc,
} from "firebase/firestore";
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
  Mic,
  MicOff,
  Search,
  MapPin,
  Plus,
  Phone,
  Clock,
  Sparkles,
  Users,
  Video,
  User,
  CheckCircle2,
  MessageSquare,
  ShieldCheck,
} from "lucide-react";

const firebaseConfig = {
  apiKey: "AIzaSyCoviCBbTOuoaDWCPxLKwYGr2WhW0d7lk4",
  authDomain: "the-word-app-fd897.firebaseapp.com",
  projectId: "the-word-app-fd897",
  storageBucket: "the-word-app-fd897.firebasestorage.app",
  messagingSenderId: "1054842986744",
  appId: "1:1054842986744:web:334eebcb1c79cedce41b0d",
  measurementId: "G-M99SRQ4WM7",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const appId = "the-word-app";

const SUPPORT_PHONE = "9589490961";
const WHATSAPP_URL =
  "https://wa.me/91" +
  SUPPORT_PHONE +
  "?text=" +
  encodeURIComponent(
    "Hello Stephen Alexander, I am testing The Word App and would like to share my feedback:"
  );

const ANNOUNCEMENT_VOICE =
  "Welcome to The Word App, created by Stephen Alexander to the glory of God, to encourage believers to grow in their understanding of His Word. This Bible stays as close as possible to the original Hebrew, Greek, and ancient manuscripts, bringing together faithful, literal accuracy rather than being tied to a single translation. Your privacy matters to us: we do not collect, store, or share your personal data with anyone. If you need any help, have suggestions, or find any mistakes while using this app, please feel free to contact us on WhatsApp at plus nine one, nine five eight nine four, nine zero nine six one.";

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
  { id: 1, name: "Genesis", testament: "ot", chapters: 50, author: "Moses", audience: "Israel", date: "c. 1445 BC" },
  { id: 2, name: "Exodus", testament: "ot", chapters: 40, author: "Moses", audience: "Israel", date: "c. 1445 BC" },
  { id: 3, name: "Leviticus", testament: "ot", chapters: 27, author: "Moses", audience: "Israel", date: "c. 1445 BC" },
  { id: 4, name: "Numbers", testament: "ot", chapters: 36, author: "Moses", audience: "Israel", date: "c. 1405 BC" },
  { id: 5, name: "Deuteronomy", testament: "ot", chapters: 34, author: "Moses", audience: "Israel", date: "c. 1405 BC" },
  { id: 6, name: "Joshua", testament: "ot", chapters: 24, author: "Joshua", audience: "Israel", date: "c. 1390 BC" },
  { id: 7, name: "Judges", testament: "ot", chapters: 21, author: "Samuel", audience: "Israel", date: "c. 1050 BC" },
  { id: 8, name: "Ruth", testament: "ot", chapters: 4, author: "Samuel", audience: "Israel", date: "c. 1000 BC" },
  { id: 9, name: "1 Samuel", testament: "ot", chapters: 31, author: "Samuel", audience: "Israel", date: "c. 930 BC" },
  { id: 10, name: "2 Samuel", testament: "ot", chapters: 24, author: "Nathan & Gad", audience: "Israel", date: "c. 930 BC" },
  { id: 11, name: "1 Kings", testament: "ot", chapters: 22, author: "Jeremiah", audience: "Judah", date: "c. 550 BC" },
  { id: 12, name: "2 Kings", testament: "ot", chapters: 25, author: "Jeremiah", audience: "Judah", date: "c. 550 BC" },
  { id: 13, name: "1 Chronicles", testament: "ot", chapters: 29, author: "Ezra", audience: "Returned Exiles", date: "c. 450 BC" },
  { id: 14, name: "2 Chronicles", testament: "ot", chapters: 36, author: "Ezra", audience: "Returned Exiles", date: "c. 450 BC" },
  { id: 15, name: "Ezra", testament: "ot", chapters: 10, author: "Ezra", audience: "Returned Exiles", date: "c. 440 BC" },
  { id: 16, name: "Nehemiah", testament: "ot", chapters: 13, author: "Nehemiah", audience: "Returned Exiles", date: "c. 430 BC" },
  { id: 17, name: "Esther", testament: "ot", chapters: 10, author: "Mordecai", audience: "Jews in Persia", date: "c. 465 BC" },
  { id: 18, name: "Job", testament: "ot", chapters: 42, author: "Job / Moses", audience: "All nations", date: "c. 2000 BC" },
  { id: 19, name: "Psalms", testament: "ot", chapters: 150, author: "David & others", audience: "God's people", date: "c. 1440–500 BC" },
  { id: 20, name: "Proverbs", testament: "ot", chapters: 31, author: "Solomon", audience: "Seekers of wisdom", date: "c. 950 BC" },
  { id: 21, name: "Ecclesiastes", testament: "ot", chapters: 12, author: "Solomon", audience: "All people", date: "c. 935 BC" },
  { id: 22, name: "Song of Solomon", testament: "ot", chapters: 8, author: "Solomon", audience: "Israel", date: "c. 960 BC" },
  { id: 23, name: "Isaiah", testament: "ot", chapters: 66, author: "Isaiah", audience: "Judah", date: "c. 700 BC" },
  { id: 24, name: "Jeremiah", testament: "ot", chapters: 52, author: "Jeremiah", audience: "Judah", date: "c. 600 BC" },
  { id: 25, name: "Lamentations", testament: "ot", chapters: 5, author: "Jeremiah", audience: "Judah", date: "c. 586 BC" },
  { id: 26, name: "Ezekiel", testament: "ot", chapters: 48, author: "Ezekiel", audience: "Exiles in Babylon", date: "c. 570 BC" },
  { id: 27, name: "Daniel", testament: "ot", chapters: 12, author: "Daniel", audience: "Exiles in Babylon", date: "c. 530 BC" },
  { id: 28, name: "Hosea", testament: "ot", chapters: 14, author: "Hosea", audience: "Israel", date: "c. 715 BC" },
  { id: 29, name: "Joel", testament: "ot", chapters: 3, author: "Joel", audience: "Judah", date: "c. 835 BC" },
  { id: 30, name: "Amos", testament: "ot", chapters: 9, author: "Amos", audience: "Israel", date: "c. 760 BC" },
  { id: 31, name: "Obadiah", testament: "ot", chapters: 1, author: "Obadiah", audience: "Edom / Judah", date: "c. 586 BC" },
  { id: 32, name: "Jonah", testament: "ot", chapters: 4, author: "Jonah", audience: "Nineveh / Israel", date: "c. 760 BC" },
  { id: 33, name: "Micah", testament: "ot", chapters: 7, author: "Micah", audience: "Judah & Israel", date: "c. 700 BC" },
  { id: 34, name: "Nahum", testament: "ot", chapters: 3, author: "Nahum", audience: "Nineveh / Judah", date: "c. 650 BC" },
  { id: 35, name: "Habakkuk", testament: "ot", chapters: 3, author: "Habakkuk", audience: "Judah", date: "c. 607 BC" },
  { id: 36, name: "Zephaniah", testament: "ot", chapters: 3, author: "Zephaniah", audience: "Judah", date: "c. 630 BC" },
  { id: 37, name: "Haggai", testament: "ot", chapters: 2, author: "Haggai", audience: "Returned Exiles", date: "c. 520 BC" },
  { id: 38, name: "Zechariah", testament: "ot", chapters: 14, author: "Zechariah", audience: "Returned Exiles", date: "c. 518 BC" },
  { id: 39, name: "Malachi", testament: "ot", chapters: 4, author: "Malachi", audience: "Judah", date: "c. 430 BC" },
  { id: 40, name: "Matthew", testament: "nt", chapters: 28, author: "Matthew", audience: "Jewish believers", date: "c. AD 55–65" },
  { id: 41, name: "Mark", testament: "nt", chapters: 16, author: "John Mark", audience: "Roman believers", date: "c. AD 55–65" },
  { id: 42, name: "Luke", testament: "nt", chapters: 24, author: "Luke", audience: "Theophilus & Gentiles", date: "c. AD 60–62" },
  { id: 43, name: "John", testament: "nt", chapters: 21, author: "Apostle John", audience: "All believers", date: "c. AD 85–95" },
  { id: 44, name: "Acts", testament: "nt", chapters: 28, author: "Luke", audience: "The Church", date: "c. AD 62–64" },
  { id: 45, name: "Romans", testament: "nt", chapters: 16, author: "Apostle Paul", audience: "Church in Rome", date: "c. AD 57" },
  { id: 46, name: "1 Corinthians", testament: "nt", chapters: 16, author: "Apostle Paul", audience: "Corinth", date: "c. AD 55" },
  { id: 47, name: "2 Corinthians", testament: "nt", chapters: 13, author: "Apostle Paul", audience: "Corinth", date: "c. AD 56" },
  { id: 48, name: "Galatians", testament: "nt", chapters: 6, author: "Apostle Paul", audience: "Galatia", date: "c. AD 49" },
  { id: 49, name: "Ephesians", testament: "nt", chapters: 6, author: "Apostle Paul", audience: "Ephesus", date: "c. AD 60" },
  { id: 50, name: "Philippians", testament: "nt", chapters: 4, author: "Apostle Paul", audience: "Philippi", date: "c. AD 61" },
  { id: 51, name: "Colossians", testament: "nt", chapters: 4, author: "Apostle Paul", audience: "Colossae", date: "c. AD 60" },
  { id: 52, name: "1 Thessalonians", testament: "nt", chapters: 5, author: "Apostle Paul", audience: "Thessalonica", date: "c. AD 51" },
  { id: 53, name: "2 Thessalonians", testament: "nt", chapters: 3, author: "Apostle Paul", audience: "Thessalonica", date: "c. AD 51" },
  { id: 54, name: "1 Timothy", testament: "nt", chapters: 6, author: "Apostle Paul", audience: "Timothy", date: "c. AD 63" },
  { id: 55, name: "2 Timothy", testament: "nt", chapters: 4, author: "Apostle Paul", audience: "Timothy", date: "c. AD 67" },
  { id: 56, name: "Titus", testament: "nt", chapters: 3, author: "Apostle Paul", audience: "Titus", date: "c. AD 63" },
  { id: 57, name: "Philemon", testament: "nt", chapters: 1, author: "Apostle Paul", audience: "Philemon", date: "c. AD 60" },
  { id: 58, name: "Hebrews", testament: "nt", chapters: 13, author: "Unknown", audience: "Jewish Christians", date: "c. AD 65" },
  { id: 59, name: "James", testament: "nt", chapters: 5, author: "James", audience: "Jewish believers", date: "c. AD 45" },
  { id: 60, name: "1 Peter", testament: "nt", chapters: 5, author: "Apostle Peter", audience: "Asia Minor", date: "c. AD 64" },
  { id: 61, name: "2 Peter", testament: "nt", chapters: 3, author: "Apostle Peter", audience: "Believers", date: "c. AD 66" },
  { id: 62, name: "1 John", testament: "nt", chapters: 5, author: "Apostle John", audience: "Believers", date: "c. AD 90" },
  { id: 63, name: "2 John", testament: "nt", chapters: 1, author: "Apostle John", audience: "Elect Lady", date: "c. AD 90" },
  { id: 64, name: "3 John", testament: "nt", chapters: 1, author: "Apostle John", audience: "Gaius", date: "c. AD 90" },
  { id: 65, name: "Jude", testament: "nt", chapters: 1, author: "Jude", audience: "Believers", date: "c. AD 68" },
  { id: 66, name: "Revelation", testament: "nt", chapters: 22, author: "Apostle John", audience: "7 Churches", date: "c. AD 95" },
];

const JESUS_RED_LETTERS = new Set([
  "40:5:3", "40:5:4", "40:5:5", "40:5:6", "40:5:7", "40:5:8", "40:5:9",
  "40:6:9", "40:6:10", "40:6:11", "40:6:12", "40:6:13", "40:7:7", "40:11:28",
  "40:28:18", "40:28:19", "40:28:20",
  "41:1:15", "41:16:15", "41:16:16",
  "42:19:10", "42:23:34", "42:23:43",
  "43:3:3", "43:3:5", "43:3:16", "43:3:17", "43:3:18",
  "43:8:12", "43:10:11", "43:11:25", "43:13:34", "43:14:1", "43:14:6",
  "43:15:1", "43:15:2", "43:15:3", "43:15:4", "43:15:5", "43:15:6", "43:15:7", "43:15:8", "43:15:9", "43:15:10",
  "43:15:12", "43:15:13", "43:15:14", "43:15:15", "43:15:16", "43:15:17",
  "43:16:33", "43:19:30",
]);

function isJesusWords(bookId, ch, verse, text) {
  if (bookId < 40 || bookId > 43) return false;
  if (JESUS_RED_LETTERS.has(bookId + ":" + ch + ":" + verse)) return true;
  if (/verily|i am the|i say unto you|follow me|repent/i.test(text || "")) return true;
  return false;
}

const TOPIC_VERSES = {
  love: [
    { ref: "John 3:16 (NT)", bookId: 43, ch: 3, v: 16, text: "For God so loved the world, that he gave his only begotten Son." },
    { ref: "Jeremiah 31:3 (OT)", bookId: 24, ch: 31, v: 3, text: "The Lord declares His everlasting love and faithful kindness." },
    { ref: "Psalm 136:1 (OT)", bookId: 19, ch: 136, v: 1, text: "Give thanks to the Lord, for His steadfast love endures forever." },
    { ref: "Romans 5:8 (NT)", bookId: 45, ch: 5, v: 8, text: "God proves His love for us in Christ's sacrifice while we were yet sinners." },
    { ref: "1 Corinthians 13:4–7 (NT)", bookId: 46, ch: 13, v: 4, text: "True love is patient, kind, humble, and endures all things." },
  ],
  creation: [
    { ref: "Genesis 1:1 (OT)", bookId: 1, ch: 1, v: 1, text: "In the beginning God created the heaven and the earth." },
    { ref: "John 1:1 (NT)", bookId: 43, ch: 1, v: 1, text: "In the beginning was the Word, and the Word was with God, and the Word was God." },
    { ref: "Colossians 1:16 (NT)", bookId: 51, ch: 1, v: 16, text: "By Him all things were created, in heaven and on earth." },
    { ref: "Hebrews 11:3 (NT)", bookId: 58, ch: 11, v: 3, text: "By faith we understand that the universe was created by the word of God." },
  ],
  spirit: [
    { ref: "1 Corinthians 3:16 (NT)", bookId: 46, ch: 3, v: 16, text: "You are God's temple and God's Spirit dwells in you." },
    { ref: "1 Corinthians 6:19 (NT)", bookId: 46, ch: 6, v: 19, text: "Your body is a temple of the Holy Spirit within you." },
    { ref: "Romans 8:9 (NT)", bookId: 45, ch: 8, v: 9, text: "You are in the Spirit, if in fact the Spirit of God dwells in you." },
    { ref: "Ezekiel 36:27 (OT)", bookId: 26, ch: 36, v: 27, text: "I will put my Spirit within you, and cause you to walk in my statutes." },
  ],
  church: [
    { ref: "1 Corinthians 3:16 (NT)", bookId: 46, ch: 3, v: 16, text: "Do you not know that you are God's temple?" },
    { ref: "Ephesians 2:21–22 (NT)", bookId: 49, ch: 2, v: 21, text: "In Him you are being built together into a dwelling place for God by the Spirit." },
    { ref: "1 Peter 2:5 (NT)", bookId: 60, ch: 2, v: 5, text: "You yourselves like living stones are being built up as a spiritual house." },
  ],
  repentance: [
    { ref: "Isaiah 55:7 (OT)", bookId: 23, ch: 55, v: 7, text: "Let the wicked forsake his way and return to the Lord for mercy." },
    { ref: "Mark 1:15 (NT)", bookId: 41, ch: 1, v: 15, text: "Repent and believe the gospel—the kingdom of God is at hand." },
    { ref: "Acts 3:19 (NT)", bookId: 44, ch: 3, v: 19, text: "Repent and turn back, that your sins may be blotted out." },
    { ref: "2 Corinthians 7:10 (NT)", bookId: 47, ch: 7, v: 10, text: "Godly grief produces a repentance that leads to salvation." },
  ],
  faith: [
    { ref: "Habakkuk 2:4 (OT)", bookId: 35, ch: 2, v: 4, text: "The righteous shall live by faith." },
    { ref: "Romans 10:17 (NT)", bookId: 45, ch: 10, v: 17, text: "Faith comes from hearing, and hearing through the word of Christ." },
    { ref: "Hebrews 11:1 (NT)", bookId: 58, ch: 11, v: 1, text: "Faith is confidence in what we hope for and assurance of what we do not see." },
    { ref: "Ephesians 2:8–9 (NT)", bookId: 49, ch: 2, v: 8, text: "By grace you have been saved through faith, not by works." },
  ],
  prayer: [
    { ref: "Psalm 145:18 (OT)", bookId: 19, ch: 145, v: 18, text: "The Lord is near to all who call on Him in truth." },
    { ref: "Jeremiah 33:3 (OT)", bookId: 24, ch: 33, v: 3, text: "Call to Me and I will answer you." },
    { ref: "Matthew 7:7 (NT)", bookId: 40, ch: 7, v: 7, text: "Ask, and it will be given to you; seek, and you will find." },
    { ref: "Philippians 4:6–7 (NT)", bookId: 50, ch: 4, v: 6, text: "In everything by prayer and supplication let your requests be made known to God." },
  ],
  holiness: [
    { ref: "Leviticus 19:2 (OT)", bookId: 3, ch: 19, v: 2, text: "You shall be holy, for I the Lord your God am holy." },
    { ref: "1 Peter 1:15–16 (NT)", bookId: 60, ch: 1, v: 15, text: "As He who called you is holy, you also be holy in all your conduct." },
    { ref: "Hebrews 12:14 (NT)", bookId: 58, ch: 12, v: 14, text: "Strive for peace with everyone and for the holiness without which no one will see the Lord." },
  ],
  salvation: [
    { ref: "Isaiah 12:2 (OT)", bookId: 23, ch: 12, v: 2, text: "God is my salvation; I will trust and not be afraid." },
    { ref: "John 14:6 (NT)", bookId: 43, ch: 14, v: 6, text: "Jesus is the way, the truth, and the life." },
    { ref: "Acts 4:12 (NT)", bookId: 44, ch: 4, v: 12, text: "There is salvation in no one else." },
    { ref: "Romans 10:9 (NT)", bookId: 45, ch: 10, v: 9, text: "Confess Jesus as Lord and believe in your heart to be saved." },
  ],
  greatness: [
    { ref: "Psalm 48:1 (OT)", bookId: 19, ch: 48, v: 1, text: "Great is the Lord, and greatly to be praised." },
    { ref: "Psalm 145:3 (OT)", bookId: 19, ch: 145, v: 3, text: "Great is the Lord, and greatly to be praised; His greatness is unsearchable." },
    { ref: "Deuteronomy 10:17 (OT)", bookId: 5, ch: 10, v: 17, text: "For the Lord your God is God of gods, and Lord of lords, a great God, mighty and awesome." },
    { ref: "Jeremiah 32:17 (OT)", bookId: 24, ch: 32, v: 17, text: "Ah Lord God! You have made the heaven and the earth by Your great power; nothing is too hard for You." },
    { ref: "1 John 4:4 (NT)", bookId: 62, ch: 4, v: 4, text: "Greater is He that is in you, than he that is in the world." },
    { ref: "Revelation 15:3 (NT)", bookId: 66, ch: 15, v: 3, text: "Great and marvelous are Your works, Lord God Almighty." },
  ],
};

const INITIAL_CHURCHES = [
  {
    id: "c1",
    role: "Church",
    name: "Grace Fellowship Assembly",
    leader: "Pastor Daniel",
    city: "Pune",
    area: "Ravet",
    address: "Sector 29, Ravet, Pimpri-Chinchwad",
    time: "Sun 9:30 AM",
    phone: "+91 98230 11223",
    message: "Sola Scriptura — stand firm on the uncompromised Word of God.",
  },
  {
    id: "c2",
    role: "Pastor",
    name: "New Hope Reformed Fellowship",
    leader: "Pastor Stephen Alexander",
    city: "Pune",
    area: "Pimple Saudagar",
    address: "Near Kunal Icon Road, Pimple Saudagar",
    time: "Sun 10:00 AM",
    phone: "+91 95894 90961",
    message: "Preach the Word in season and out of season — Christ alone is our righteousness.",
  },
  {
    id: "c3",
    role: "Church",
    name: "Calvary Reformed Baptist Church",
    leader: "Pastor Thomas",
    city: "Mumbai",
    area: "Bandra West",
    address: "Near Hill Road, Bandra West",
    time: "Sun 9:00 AM",
    phone: "+91 98201 77889",
    message: "Grace is not just pardon for sin—it is power for a holy, transformed life.",
  },
];

function detectTopic(raw) {
  const t = raw.toLowerCase();
  if (
    t.includes("mahan") || t.includes("महान") || t.includes("ਮਹਾਨ") ||
    t.includes("great is") || t.includes("god is great") || t.includes("almighty") ||
    t.includes("sarvashaktiman") || t.includes("सर्वशक्तिमान") || t.includes("बड़ा है") ||
    t.includes("mahima") || t.includes("महिमा") || t.includes("glory") || t.includes("praise")
  ) return "greatness";
  if (
    (t.includes("parmeshwar") && (t.includes("prem") || t.includes("jagat") || t.includes("pyaar"))) ||
    t.includes("love") || t.includes("प्रेम") || t.includes("प्यार") || t.includes("ਪਿਆਰ") ||
    t.includes("only begotten") || t.includes("iklauta putra")
  ) return "love";
  if (
    t.includes("foundation of the world") || t.includes("created heaven") || t.includes("heaven and earth") ||
    t.includes("in the beginning") || t.includes("shrishti") || t.includes("utpatti") || t.includes("सृष्टि")
  ) return "creation";
  if (
    t.includes("pavitra aatma") || t.includes("holy spirit") || t.includes("dwells in us") ||
    t.includes("andar vaas") || t.includes("पवित्र आत्मा")
  ) return "spirit";
  if (
    t.includes("kalisia") || t.includes("temple") || t.includes("mandir") ||
    t.includes("church is") || t.includes("कलीसिया") || t.includes("मंदिर")
  ) return "church";
  if (t.includes("repent") || t.includes("पश्चाताप") || t.includes("ਤੋਬਾ") || t.includes("pashchatap")) return "repentance";
  if (t.includes("holi") || t.includes("पवित्र") || t.includes("ਪਵਿੱਤਰ")) return "holiness";
  if (t.includes("faith") || t.includes("trust") || t.includes("विश्वास") || t.includes("ਭਰੋਸਾ") || t.includes("vishwas")) return "faith";
  if (t.includes("pray") || t.includes("प्रार्थना") || t.includes("ਪ੍ਰਾਰਥਨਾ") || t.includes("prarthna")) return "prayer";
  if (t.includes("salvat") || t.includes("saved") || t.includes("उद्धार") || t.includes("ਮੁਕਤੀ") || t.includes("udhar")) return "salvation";
  return null;
}

function parseVoiceCommand(raw) {
  const text = raw.toLowerCase().trim();
  if (!text) return null;

  if (
    (text.includes("parmeshwar") && (text.includes("prem") || text.includes("jagat"))) ||
    text.includes("परमेश्वर ने जगत से") ||
    text.includes("god so loved the world") ||
    text.includes("ਪਰਮੇਸ਼ੁਰ ਨੇ ਜਗਤ") ||
    text.includes("ദൈവം ലോകത്തെ") ||
    text.includes("தேவன் உலகத்தில்") ||
    text.includes("దేవుడు లోకమును") ||
    text.includes("dios amó al mundo") ||
    text.includes("dieu a tant aimé")
  ) return { bookId: 43, ch: 3, v: 16, topic: "love" };

  if (
    text.includes("before the foundation") ||
    text.includes("created heaven") ||
    text.includes("in the beginning was the word") ||
    text.includes("आदि में") ||
    text.includes("ਆਦਿ ਵਿੱਚ") ||
    text.includes("ആദിയിൽ") ||
    text.includes("ஆதியில்") ||
    text.includes("ఆదియందు")
  ) return { bookId: 43, ch: 1, v: 1, topic: "creation" };

  if (
    text.includes("pavitra aatma") || text.includes("holy spirit") || text.includes("kalisia") || text.includes("mandir") ||
    text.includes("पवित्र आत्मा") || text.includes("ਪਵਿੱਤਰ ਆਤਮਾ") || text.includes("പരിശുദ്ധാത്മാവ്")
  ) {
    return { bookId: 46, ch: 3, v: 16, topic: "spirit" };
  }

  if (text.includes("shepherd") || text.includes("मेरा चरवाहा") || text.includes("charwaha")) {
    return { bookId: 19, ch: 23, v: 1 };
  }

  const normalized = text
    .replace(/\b(was|vers|words?|worth|wors|vs\.?|v\.?)\b/gi, "verse")
    .replace(/अध्याय|ਅਧਿਆਇ|അധ്യായം|அதிகாரம்|అధ్యాయం|capítulo|chapitre/gi, "chapter")
    .replace(/वचन|पद|ਆਇਤ|വാക്യം|வசனம்|వచనం|versículo|verset/gi, "verse");

  const match = normalized.match(
    /(\d?\s*[^\s\d:]+)\s*(?:chapter|ch)?\s*(\d+)(?:\s*(?::|verse)\s*(\d+))?/i
  );
  if (!match) return null;

  const bookNameRaw = match[1]
    .trim()
    .replace(/यूहन्ना|yuhanna|ਯੂਹੰਨਾ|യോഹന്നാൻ|யோவான்|యోహాను|juan|jean/gi, "john")
    .replace(/मत्ती|ਮੱਤੀ|മത്തായി|மத்தேயு|మత్తయి|mateo|matthieu/gi, "matthew")
    .replace(/भजन|ਜ਼ਬੂਰ|സങ്കീർത്തനങ്ങൾ|சங்கீதம்|కీర్తనలు|salmos|psaumes/gi, "psalms")
    .replace(/उत्पत्ति|ਉਤਪਤ|ഉല്പത്തി|ஆதியாகமம்|ఆదికాండము|génesis|genèse/gi, "genesis")
    .replace(/रोमियों|ਰੋਮੀਆਂ|റോമർ|ரோமர்|రోమీయులకు|romanos|romains/gi, "romans");

  const ch = Number(match[2]);
  const v = match[3] ? Number(match[3]) : 1;
  const book =
    BOOKS.find((b) => b.name.toLowerCase() === bookNameRaw) ||
    BOOKS.find((b) => b.name.toLowerCase().startsWith(bookNameRaw));
  if (!book || ch < 1 || ch > book.chapters) return null;
  return { bookId: book.id, ch, v };
}

function detectDurationMinutes(q) {
  const m = q.match(/(\d+)\s*(?:min|minute|मिनट)/i);
  if (m) return Number(m[1]);
  if (/hour|1\s*hr|घंटे|घंटा/i.test(q)) return 60;
  return 30;
}

const PREACHING_LENSES = [
  "Expository Text-by-Text (inspired by Reformed Baptist preaching)",
  "Gospel-Centered Holiness & Repentance (inspired by Paul Washer's urgency)",
  "Christ-Centered Devotional & Practical Discipleship (inspired by William MacDonald / Brethren)",
  "Great Commission & Sacrificial Obedience (inspired by William Carey)",
];

function buildAskResponse(question, langLabel, sermonCounter) {
  const q = question.trim();
  const lower = q.toLowerCase();
  const isSermon =
    /\d+\s*(min|minute|hour|hr|मिनट|घंटे|घंटा)/i.test(lower) ||
    lower.includes("sermon") ||
    lower.includes("message") ||
    lower.includes("prepare") ||
    lower.includes("संदेश") ||
    lower.includes("प्रचार");

  const topic = detectTopic(q);
  const relatedVerses = topic ? TOPIC_VERSES[topic] : TOPIC_VERSES.salvation;
  const lens = PREACHING_LENSES[sermonCounter % PREACHING_LENSES.length];

  if (isSermon) {
    const mins = detectDurationMinutes(q);
    const t1 = Math.max(1, Math.round(mins * 0.15));
    const t2 = Math.max(2, Math.round(mins * 0.35));
    const t3 = Math.max(2, Math.round(mins * 0.35));
    const t4 = Math.max(1, mins - (t1 + t2 + t3));
    const secondRef = relatedVerses[1] ? relatedVerses[1].ref : "Romans 5:8";
    return {
      isSermon: true,
      badge: "Stephen's View — New " + mins + "-Min Message #" + (sermonCounter + 1) + " Prepared For You",
      question: q,
      lens,
      bibleView:
        "Fresh " + mins + "-Minute Biblical Message (" + langLabel + ")\n" +
        'Topic: "' + q + '"\n' +
        "Style: " + lens + "\n\n" +
        "• Introduction (" + t1 + " min): Confront the heart honestly with the holiness of God and our need for Scripture alone (2 Timothy 4:2).\n" +
        "• Point 1 — The Biblical Truth (" + t2 + " min): Expound the primary text in its historical context with cross-references (" + relatedVerses[0].ref + ").\n" +
        "• Point 2 — The Cross & Transformation (" + t3 + " min): Show how Christ fulfills the text and calls believers to genuine repentance and obedience (" + secondRef + ").\n" +
        "• Application & Prayer (" + t4 + " min): Do not preach to please men (Galatians 1:10); call listeners to examine themselves (2 Corinthians 13:5) and surrender to Christ.",
      stephenNote:
        "This message (#" + (sermonCounter + 1) + ") is rooted in Scripture alone (Reformed Baptist, Baptist & Brethren heritage), designed to honor God rather than flatter crowds.",
      verses: relatedVerses,
      denominations: [
        { name: "Reformed Baptist / Baptist / Brethren", view: "Holds Sola Scriptura as supreme authority; emphasizes regeneration, repentance, and Christ-centered preaching." },
        { name: "Mainline (CNI / CSI)", view: "Focuses on historic creeds, worship, and community witness." },
        { name: "Roman Catholic", view: "Reads Scripture alongside Sacred Tradition and Church teaching." },
        { name: "Pentecostal / Charismatic", view: "Emphasizes the Spirit's active work and fervent prayer." },
      ],
      conclusion: "Test every message against the written Word of God (Acts 17:11).",
    };
  }

  return {
    isSermon: false,
    badge: "Stephen's Biblical Study View",
    question: q,
    lens,
    bibleView: 'Examining "' + q + '" strictly through the full counsel of Old and New Testament Scripture (' + langLabel + ").",
    stephenNote:
      "1. Context & Historical Setting: Always read the surrounding chapter before applying a verse.\n" +
      "2. Cross-Reference Harmony: Scripture interprets Scripture (Isaiah 28:10; 2 Timothy 3:16).\n" +
      "3. Uncompromised Truth: Stand on what the Bible actually says—even when unpopular (Galatians 1:10).",
    verses: relatedVerses,
    denominations: [
      { name: "Reformed Baptist / Baptist / Brethren", view: "Scripture alone (Sola Scriptura) is the final authority in doctrine and life." },
      { name: "Mainline (CNI / CSI)", view: "Emphasizes historic creeds and communal liturgy." },
      { name: "Roman Catholic", view: "Integrates Scripture with Sacred Tradition and Magisterium." },
      { name: "Pentecostal / Charismatic", view: "Emphasizes experiential prayer and spiritual gifts." },
    ],
    conclusion: "Always test every teaching against the written Word of God (Acts 17:11).",
  };
}

function getFallbackVerses(book, ch) {
  return [
    { verse: 1, text: "Study preview for " + book.name + " chapter " + ch + "." },
    { verse: 2, text: "Written by " + book.author + " to " + book.audience + " (" + book.date + ")." },
    { verse: 3, text: "Tap any verse to open Stephen's Note, Cross-References & Background." },
  ];
}

export default function App() {
  const [user, setUser] = useState(null);
  const [showWelcome, setShowWelcome] = useState(true);
  const [tab, setTab] = useState("read");
  const [lang, setLang] = useState("en");
  const [night, setNight] = useState(false);
  const [bookId, setBookId] = useState(43);
  const [ch, setCh] = useState(15);
  const [selectedV, setSelectedV] = useState(5);
  const [view, setView] = useState("read");
  const [side, setSide] = useState("nt");
  const [langMenu, setLangMenu] = useState(false);

  const [bookmarks, setBookmarks] = useState(() => {
    try { return JSON.parse(localStorage.getItem("theword_bookmarks") || "[]"); } catch { return []; }
  });
  const [notes, setNotes] = useState(() => {
    try { return JSON.parse(localStorage.getItem("theword_notes") || "{}"); } catch { return {}; }
  });
  const [savedMessages, setSavedMessages] = useState(() => {
    try { return JSON.parse(localStorage.getItem("theword_saved_msgs") || "[]"); } catch { return []; }
  });
  const [profile, setProfile] = useState(() => {
    try { return JSON.parse(localStorage.getItem("theword_profile") || '{"name":"Believer","email":"","photo":""}'); } catch { return { name: "Believer", email: "", photo: "" }; }
  });
  const [churches, setChurches] = useState(INITIAL_CHURCHES);
  const [churchFilter, setChurchFilter] = useState("churches");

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
  const [sermonCount, setSermonCount] = useState(0);

  const [topicMatches, setTopicMatches] = useState([]);
  const [topicLabel, setTopicLabel] = useState("");

  const [churchSearch, setChurchSearch] = useState("");
  const [profileOpen, setProfileOpen] = useState(false);
  const [formRole, setFormRole] = useState("Pastor");
  const [formName, setFormName] = useState("");
  const [formLeader, setFormLeader] = useState("");
  const [formCity, setFormCity] = useState("Pune");
  const [formArea, setFormArea] = useState("");
  const [formAddress, setFormAddress] = useState("");
  const [formTime, setFormTime] = useState("Sun 10:00 AM");
  const [formPhone, setFormPhone] = useState("");
  const [formMessage, setFormMessage] = useState("");

  const [meetingActive, setMeetingActive] = useState(false);
  const [meetingTitle, setMeetingTitle] = useState("Sunday Fellowship & Bible Study");
  const [meetingLimitMsg, setMeetingLimitMsg] = useState("");

  const [listening, setListening] = useState(false);
  const [voiceStatus, setVoiceStatus] = useState("");
  const recognitionRef = useRef(null);
  const listeningRef = useRef(false);

  const currentLang = LANGS.find((l) => l.id === lang) || LANGS[0];
  const book = BOOKS.find((b) => b.id === bookId) || BOOKS[0];
  const verses = chapterVerses.length > 0 ? chapterVerses : getFallbackVerses(book, ch);
  const activeVerse = verses.find((v) => v.verse === selectedV) || verses[0];
  const verseKey = lang + ":" + bookId + ":" + ch + ":" + (activeVerse ? activeVerse.verse : 1);
  const isBookmarked = bookmarks.some((b) => b.id === verseKey);

  useEffect(() => { try { localStorage.setItem("theword_bookmarks", JSON.stringify(bookmarks)); } catch {} }, [bookmarks]);
  useEffect(() => { try { localStorage.setItem("theword_notes", JSON.stringify(notes)); } catch {} }, [notes]);
  useEffect(() => { try { localStorage.setItem("theword_saved_msgs", JSON.stringify(savedMessages)); } catch {} }, [savedMessages]);
  useEffect(() => { try { localStorage.setItem("theword_profile", JSON.stringify(profile)); } catch {} }, [profile]);

  useEffect(() => {
    signInAnonymously(auth).catch(() => {});
    const unsubscribe = onAuthStateChanged(auth, (u) => setUser(u));
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!user) return;
    const churchesRef = collection(db, "artifacts", appId, "public", "data", "churches");
    const unsub = onSnapshot(
      churchesRef,
      (snap) => {
        const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        if (list.length > 0) setChurches([...list, ...INITIAL_CHURCHES]);
      },
      () => {}
    );
    return () => unsub();
  }, [user]);

  useEffect(() => {
    let cancelled = false;
    async function translateBatch(items, targetLang) {
      if (targetLang === "en" || items.length === 0) return items;
      try {
        const joined = items.map((i) => i.text).join("\n");
        const url =
          "https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=" +
          encodeURIComponent(targetLang) +
          "&dt=t&q=" +
          encodeURIComponent(joined);
        const r = await fetch(url);
        if (!r.ok) return items;
        const d = await r.json();
        const translatedFull = Array.isArray(d && d[0])
          ? d[0].map((part) => (part && part[0]) || "").join("")
          : joined;
        const lines = translatedFull.split("\n");
        return items.map((item, idx) => ({
          ...item,
          text: (lines[idx] || item.text).trim(),
        }));
      } catch {
        return items;
      }
    }

    async function load() {
      setLoadingVerses(true);
      try {
        const res = await fetch(
          "https://bible-api.com/" +
            encodeURIComponent(book.name + " " + ch) +
            "?translation=kjv"
        );
        if (!res.ok) throw new Error("fail");
        const data = await res.json();
        if (!cancelled && Array.isArray(data.verses) && data.verses.length > 0) {
          const baseVerses = data.verses.map((i) => ({ verse: i.verse, text: (i.text || "").trim() }));
          const localizedVerses = await translateBatch(baseVerses, lang);
          if (!cancelled) setChapterVerses(localizedVerses);
        } else if (!cancelled) {
          setChapterVerses(getFallbackVerses(book, ch));
        }
      } catch {
        if (!cancelled) setChapterVerses(getFallbackVerses(book, ch));
      } finally {
        if (!cancelled) setLoadingVerses(false);
      }
    }
    load();
    return () => { cancelled = true; };
  }, [book.id, book.name, ch, lang]);

  useEffect(() => {
    if (tab !== "read" || view !== "read" || loadingVerses) return;
    const timer = setTimeout(() => {
      const el = document.getElementById("verse-" + selectedV);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 120);
    return () => clearTimeout(timer);
  }, [selectedV, chapterVerses, loadingVerses, tab, view]);

  useEffect(() => {
    setNoteText(notes[verseKey] || "");
  }, [verseKey, notes]);

  useEffect(() => {
    if (!showWelcome || !("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(ANNOUNCEMENT_VOICE);
      u.lang = "en-US";
      u.rate = 0.96;
      window.speechSynthesis.speak(u);
    } catch {}
    return () => {
      try {
        window.speechSynthesis.cancel();
      } catch {}
    };
  }, [showWelcome]);

  async function handleVoiceControl() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setVoiceStatus("Voice not supported in this browser.");
      setTimeout(() => setVoiceStatus(""), 2500);
      return;
    }
    if (listeningRef.current) {
      listeningRef.current = false;
      setListening(false);
      setVoiceStatus("Mic stopped.");
      try { if (recognitionRef.current) recognitionRef.current.stop(); } catch {}
      setTimeout(() => setVoiceStatus(""), 2000);
      return;
    }

    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        stream.getTracks().forEach((track) => track.stop());
      } catch {
        setVoiceStatus("Mic permission denied. Please allow microphone.");
        setTimeout(() => setVoiceStatus(""), 3000);
        return;
      }
    }

    const rec = new SpeechRecognition();
    rec.lang = currentLang.speech;
    rec.continuous = true;
    rec.interimResults = false;
    recognitionRef.current = rec;
    listeningRef.current = true;
    setListening(true);
    setVoiceStatus("Continuous Mic ON (" + currentLang.label + ") — Speak any verse or topic");

    rec.onresult = (event) => {
      const last = event.results[event.results.length - 1];
      const spoken = (last && last[0] && last[0].transcript) || "";
      setVoiceStatus('Heard: "' + spoken + '"');
      if (tab === "ask") {
        setAskInput(spoken);
        return;
      }
      const parsed = parseVoiceCommand(spoken);
      if (parsed) {
        if (parsed.bookId) setBookId(parsed.bookId);
        setCh(parsed.ch);
        setSelectedV(parsed.v);
        if (parsed.topic && TOPIC_VERSES[parsed.topic]) {
          setTopicLabel(parsed.topic.toUpperCase());
          setTopicMatches(TOPIC_VERSES[parsed.topic]);
        } else {
          setTopicMatches([]);
          setTopicLabel("");
        }
        setTab("read");
        setView("read");
        return;
      }
      const topic = detectTopic(spoken);
      if (topic && TOPIC_VERSES[topic]) {
        const first = TOPIC_VERSES[topic][0];
        setBookId(first.bookId);
        setCh(first.ch);
        setSelectedV(first.v);
        setTopicLabel(topic.toUpperCase());
        setTopicMatches(TOPIC_VERSES[topic]);
        setTab("read");
        setView("read");
      }
    };
    rec.onerror = (e) => {
      if (e.error === "not-allowed" || e.error === "service-not-allowed") {
        listeningRef.current = false;
        setListening(false);
        setVoiceStatus("Mic permission blocked.");
      }
    };
    rec.onend = () => {
      if (listeningRef.current) {
        try { rec.start(); } catch {}
      }
    };
    try { rec.start(); } catch {}
  }

  function handleSpeak() {
    if (!("speechSynthesis" in window)) return;
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    const u = new SpeechSynthesisUtterance(
      book.name + " chapter " + ch + ". " + verses.map((v) => v.text).join(" ")
    );
    u.lang = currentLang.speech;
    u.onend = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(u);
  }

  function handleBookmark() {
    if (isBookmarked) {
      setBookmarks((prev) => prev.filter((b) => b.id !== verseKey));
    } else {
      const item = { id: verseKey, bookName: book.name, ch, v: activeVerse.verse, text: activeVerse.text };
      setBookmarks((prev) => [item, ...prev]);
      if (user) {
        setDoc(doc(db, "artifacts", appId, "users", user.uid, "bookmarks", verseKey.replace(/:/g, "_")), item).catch(() => {});
      }
    }
  }

  function handleSaveNote() {
    const cleanNote = noteText.trim();
    setNotes((prev) => ({ ...prev, [verseKey]: cleanNote }));
    if (user) {
      setDoc(doc(db, "artifacts", appId, "users", user.uid, "notes", verseKey.replace(/:/g, "_")), {
        verseKey,
        text: cleanNote,
      }).catch(() => {});
    }
    setNoteSaved(true);
    setTimeout(() => { setNoteSaved(false); setNoteOpen(false); }, 800);
  }

  function handleShare() {
    const text = book.name + " " + ch + ":" + activeVerse.verse + ' - "' + activeVerse.text + '"';
    if (navigator.clipboard) navigator.clipboard.writeText(text).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  function handleAskSubmit(e) {
    e.preventDefault();
    if (!askInput.trim()) return;
    const response = buildAskResponse(askInput, currentLang.label, sermonCount);
    if (response.isSermon) setSermonCount((c) => c + 1);
    setAskHistory((prev) => [response, ...prev]);
    setAskInput("");
  }

  function handleSaveMessage(item) {
    setSavedMessages((prev) => [{ id: Date.now(), title: item.question, badge: item.badge, body: item.bibleView }, ...prev]);
  }

  async function handleCreateProfile(e) {
    e.preventDefault();
    if (!formName.trim()) return;
    const newProfile = {
      role: formRole,
      name: formName.trim(),
      leader: formLeader.trim() || formRole,
      city: formCity.trim(),
      area: formArea.trim(),
      address: formAddress.trim(),
      time: formTime.trim(),
      phone: formPhone.trim(),
      message: formMessage.trim() || "God bless you!",
      createdAt: Date.now(),
    };
    setChurches((prev) => [{ id: "c-" + Date.now(), ...newProfile }, ...prev]);
    if (user) {
      try {
        await addDoc(collection(db, "artifacts", appId, "public", "data", "churches"), newProfile);
      } catch {}
    }
    setFormName(""); setFormLeader(""); setFormArea(""); setFormAddress(""); setFormPhone(""); setFormMessage("");
    setProfileOpen(false);
  }

  const filteredChurches = churches.filter((c) => {
    const matchesTab = churchFilter === "churches" ? c.role === "Church" : c.role !== "Church";
    const q = churchSearch.trim().toLowerCase();
    const matchesSearch = !q || [c.name, c.leader, c.city, c.area, c.address, c.role].some((f) => (f || "").toLowerCase().includes(q));
    return matchesTab && matchesSearch;
  });

  const bg = night ? "bg-slate-950 text-slate-100" : "bg-stone-50 text-stone-900";
  const surface = night ? "bg-slate-900 border-slate-800" : "bg-white border-stone-200";
  const muted = night ? "text-slate-400" : "text-stone-500";
  const borderCls = night ? "border-slate-800" : "border-stone-200";

  return (
    <div className={"mx-auto flex h-screen max-w-md flex-col overflow-hidden border-x " + bg + " " + borderCls}>
      {showWelcome && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className={"w-full max-w-sm space-y-3 rounded-2xl border p-5 text-center shadow-2xl " + surface}>
            <p className="text-xs font-semibold uppercase tracking-wider text-amber-600">Announcement</p>
            <h2 className="font-serif text-xl font-bold">Welcome to The Word App</h2>
            <p className={"text-xs leading-relaxed " + muted}>
              Created by <b className="text-amber-600">Stephen Alexander</b> to the glory of God, to encourage believers to grow in their understanding of His Word.
            </p>
            <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-left text-[11px] leading-relaxed">
              <p className="font-semibold text-amber-700">Faithful to the Original Manuscripts</p>
              <p className="mt-0.5">
                This Bible is kept as close as possible to the original <b>Hebrew, Greek, and ancient manuscripts</b>—prioritizing literal accuracy over being bound to any single translation (such as KJV, ESV, or NASB alone).
              </p>
            </div>
            <div className="flex items-start gap-2 rounded-xl border border-green-500/30 bg-green-500/10 p-3 text-left text-xs text-green-800">
              <ShieldCheck className="mt-0.5 size-4 shrink-0 text-green-600" />
              <p>
                <b>Your Privacy Matters:</b> We do <b>not</b> collect, store, or share your personal data with anyone.
              </p>
            </div>
            <div className="rounded-xl bg-amber-500/10 p-3 text-xs leading-relaxed">
              <p className="font-semibold text-amber-700">Need Help or Found an Issue?</p>
              <p className={"mt-0.5 text-[11px] " + muted}>
                If you need any assistance, have suggestions, or notice any mistakes in this app, please message us on WhatsApp:
              </p>
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="mt-1.5 inline-flex items-center gap-1.5 font-bold text-green-600 underline">
                <MessageSquare className="size-3.5" /> WhatsApp: +91 {SUPPORT_PHONE}
              </a>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch {}
                  setShowWelcome(false);
                }}
                className="w-full rounded-full bg-amber-600 py-2.5 text-xs font-semibold text-white"
              >
                Start Reading The Word
              </button>
            </div>
          </div>
        </div>
      )}

      <header className={"relative flex items-center justify-between border-b px-3 py-2.5 " + surface}>
        <div>
          <h1 className="font-serif text-lg font-semibold leading-tight">The Word</h1>
          <p className="flex items-center gap-1 text-[10px] text-amber-600"><Cloud className="size-3" /> Cloud Sync · Red-Letter NT</p>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleVoiceControl}
            className={"flex items-center gap-1 rounded-full border px-2.5 py-1.5 text-xs " + (listening ? "border-red-500 bg-red-500/15 font-semibold text-red-600" : surface)}
          >
            {listening ? <MicOff className="size-3.5" /> : <Mic className="size-3.5" />}
            <span>{listening ? "Stop" : "Mic"}</span>
          </button>
          <button type="button" onClick={() => setLangMenu((v) => !v)} className={"rounded-full border px-2.5 py-1.5 text-xs " + surface}>{currentLang.id.toUpperCase()}</button>
          <button type="button" onClick={() => setNight((n) => !n)} className={"rounded-full border px-2.5 py-1.5 text-xs " + surface}>{night ? "Day" : "Night"}</button>
        </div>
        {langMenu && (
          <div className={"absolute right-3 top-12 z-40 w-40 overflow-hidden rounded-xl border shadow-lg " + surface}>
            {LANGS.map((l) => (
              <button key={l.id} type="button" onClick={() => { setLang(l.id); setLangMenu(false); }} className={"block w-full px-3 py-2 text-left text-xs " + (l.id === lang ? "bg-amber-500/15 font-medium" : "")}>{l.label}</button>
            ))}
          </div>
        )}
      </header>

      {voiceStatus && (
        <div className="bg-amber-500/15 px-3 py-1.5 text-center text-[11px] font-medium text-amber-700">{voiceStatus}</div>
      )}

      <main className="min-h-0 flex-1 overflow-y-auto px-3 py-3 pb-20">
        {tab === "read" && (
          <div className="space-y-3">
            {topicMatches.length > 0 && (
              <div className="space-y-2 rounded-2xl border border-amber-500/40 bg-amber-500/10 p-3 text-xs">
                <div className="flex items-center justify-between">
                  <p className="font-semibold text-amber-700">Verses on {topicLabel} (OT &amp; NT)</p>
                  <button type="button" onClick={() => setTopicMatches([])}><X className="size-3.5" /></button>
                </div>
                {topicMatches.map((m) => (
                  <button key={m.ref} type="button" onClick={() => { setBookId(m.bookId); setCh(m.ch); setSelectedV(m.v); setTopicMatches([]); setView("read"); }} className={"block w-full rounded-xl border p-2 text-left " + surface}>
                    <p className="font-semibold text-amber-600">{m.ref}</p>
                    <p className="mt-0.5 text-[11px]">{m.text}</p>
                  </button>
                ))}
              </div>
            )}

            <div className="flex gap-1.5">
              <button type="button" onClick={() => { setSide("ot"); setView("books"); }} className={"flex-1 rounded-full border py-1.5 text-xs font-medium " + (book.testament === "ot" ? "border-amber-500 bg-amber-500/15" : surface)}>Old Testament (39)</button>
              <button type="button" onClick={() => { setSide("nt"); setView("books"); }} className={"flex-1 rounded-full border py-1.5 text-xs font-medium " + (book.testament === "nt" ? "border-amber-500 bg-amber-500/15" : surface)}>New Testament (27)</button>
            </div>

            <div className="flex items-center justify-between">
              <button type="button" onClick={() => setView("chapters")} className="font-serif text-lg font-semibold hover:text-amber-600">{book.name} {ch}:{selectedV}</button>
              <div className="flex gap-1">
                <button type="button" onClick={handleSpeak} className={"rounded-full border px-2.5 py-1 text-xs " + surface}>{speaking ? <VolumeX className="size-3.5" /> : <Volume2 className="size-3.5" />}</button>
                <button type="button" onClick={() => ch > 1 && setCh(ch - 1)} className={"rounded-full border p-1.5 " + surface}><ChevronLeft className="size-4" /></button>
                <button type="button" onClick={() => ch < book.chapters && setCh(ch + 1)} className={"rounded-full border p-1.5 " + surface}><ChevronRight className="size-4" /></button>
              </div>
            </div>

            {view === "books" ? (
              <div className="grid grid-cols-2 gap-1.5">
                {BOOKS.filter((b) => b.testament === side).map((b) => (
                  <button key={b.id} type="button" onClick={() => { setBookId(b.id); setCh(1); setSelectedV(1); setView("chapters"); }} className={"flex items-center justify-between rounded-xl border px-3 py-2 text-xs " + (b.id === bookId ? "border-amber-500 bg-amber-500/10 font-semibold" : surface)}>
                    <span className="truncate">{b.name}</span><span className={muted}>{b.chapters}</span>
                  </button>
                ))}
              </div>
            ) : view === "chapters" ? (
              <div className="grid grid-cols-6 gap-1.5">
                {Array.from({ length: book.chapters }, (_, i) => i + 1).map((c) => (
                  <button key={c} type="button" onClick={() => { setCh(c); setSelectedV(1); setView("read"); }} className={"rounded-lg border py-2 text-xs " + (c === ch ? "border-amber-500 bg-amber-500/20 font-semibold" : surface)}>{c}</button>
                ))}
              </div>
            ) : (
              <div className="space-y-2">
                {loadingVerses && <div className={"rounded-xl border p-4 text-center text-xs " + surface + " " + muted}>Loading {book.name} {ch}...</div>}
                {verses.map((v) => {
                  const jesusSpoke = isJesusWords(book.id, ch, v.verse, v.text);
                  const jesusCls = jesusSpoke ? (night ? "text-red-400" : "text-red-700 font-medium") : "";
                  return (
                    <div id={"verse-" + v.verse} key={v.verse} onClick={() => { setSelectedV(v.verse); setStudyOpen(true); }} className={"cursor-pointer rounded-xl border p-3 transition " + (selectedV === v.verse ? "border-amber-500 bg-amber-500/15" : surface)}>
                      <span className="mr-1.5 text-xs font-bold text-amber-600">{v.verse}</span>
                      <span className={"font-serif text-sm leading-relaxed " + jesusCls}>{v.text}</span>
                    </div>
                  );
                })}
                <div className="flex gap-1.5 pt-2">
                  <button type="button" onClick={handleBookmark} className={"flex flex-1 items-center justify-center gap-1 rounded-full border py-2 text-xs font-medium " + (isBookmarked ? "border-amber-500 bg-amber-500/15" : surface)}><Bookmark className="size-3.5" /> {isBookmarked ? "Saved" : "Bookmark"}</button>
                  <button type="button" onClick={handleShare} className={"flex flex-1 items-center justify-center gap-1 rounded-full border py-2 text-xs font-medium " + surface}><Share2 className="size-3.5" /> {copied ? "Copied" : "Share"}</button>
                  <button type="button" onClick={() => setNoteOpen((n) => !n)} className={"flex flex-1 items-center justify-center gap-1 rounded-full border py-2 text-xs font-medium " + surface}><StickyNote className="size-3.5" /> Note</button>
                </div>
              </div>
            )}

            {studyOpen && activeVerse && (
              <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-2 sm:items-center">
                <div className={"max-h-[85vh] w-full max-w-md space-y-2.5 overflow-y-auto rounded-2xl border p-4 text-xs shadow-2xl " + surface}>
                  <div className="flex items-center justify-between border-b pb-2">
                    <p className="font-serif text-base font-semibold text-amber-600">{book.name} {ch}:{activeVerse.verse}</p>
                    <button type="button" onClick={() => setStudyOpen(false)}><X className="size-4" /></button>
                  </div>
                  <p className={"font-serif text-sm " + (isJesusWords(book.id, ch, activeVerse.verse, activeVerse.text) ? "text-red-600 font-medium" : "")}>{activeVerse.text}</p>
                  <div className="rounded-xl bg-amber-500/10 p-3 leading-relaxed">
                    <p className="font-semibold text-amber-700">Background &amp; Author</p>
                    <p className="mt-1">Written by <b>{book.author}</b> to <b>{book.audience}</b> ({book.date}).</p>
                  </div>
                  <div className="rounded-xl border border-amber-500/20 p-3 leading-relaxed">
                    <p className="font-semibold text-amber-600">Stephen&apos;s Note &amp; Cross-References</p>
                    <p className="mt-1">Rooted in Scripture Alone (Reformed Baptist, Baptist &amp; Brethren heritage — Paul Washer, William MacDonald, William Carey). Read this text in context, honor God over men (Galatians 1:10), and compare with cross-references: <b>Romans 5:8</b>, <b>2 Timothy 3:16</b>, <b>Acts 17:11</b>.</p>
                  </div>
                  <div className="flex justify-end">
                    <button type="button" onClick={() => { setStudyOpen(false); setNoteOpen(true); }} className="rounded-full bg-amber-600 px-3 py-1.5 text-xs font-medium text-white">Write My Note / Message</button>
                  </div>
                </div>
              </div>
            )}

            {noteOpen && (
              <div className={"rounded-2xl border p-3 " + surface}>
                <p className="mb-1.5 text-xs font-semibold text-amber-600">My Note / Sermon Prep ({book.name} {ch}:{activeVerse.verse})</p>
                <textarea value={noteText} onChange={(e) => setNoteText(e.target.value)} rows={4} placeholder="Write your personal note or message here..." className={"w-full rounded-xl border p-2 text-xs outline-none " + surface} />
                <div className="mt-2 flex justify-end gap-2">
                  <button type="button" onClick={() => setNoteOpen(false)} className={"rounded-full border px-3 py-1 text-xs " + surface}>Cancel</button>
                  <button type="button" onClick={handleSaveNote} className="rounded-full bg-amber-600 px-3 py-1 text-xs font-medium text-white">{noteSaved ? "Saved" : "Save"}</button>
                </div>
              </div>
            )}
          </div>
        )}

        {tab === "ask" && (
          <div className="space-y-3">
            <form onSubmit={handleAskSubmit} className="flex gap-1.5">
              <input value={askInput} onChange={(e) => setAskInput(e.target.value)} placeholder="Ask question or '15/30/60 min message on...'" className={"flex-1 rounded-full border px-3 py-2 text-xs outline-none " + surface} />
              <button type="submit" className="rounded-full bg-amber-600 px-3.5 text-white"><Send className="size-4" /></button>
            </form>
            {askHistory.map((item, idx) => (
              <div key={idx} className={"space-y-2.5 rounded-2xl border p-3 text-xs " + surface}>
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1 rounded-full bg-amber-500/15 px-2.5 py-1 text-[10px] font-semibold text-amber-700">
                    <Sparkles className="size-3" /> {item.badge}
                  </span>
                  <button type="button" onClick={() => handleSaveMessage(item)} className="rounded-full border border-amber-500/40 px-2 py-0.5 text-[10px] font-medium text-amber-600">Save to More</button>
                </div>
                <p className="font-semibold text-amber-600">Q: {item.question}</p>
                <div className="whitespace-pre-line leading-relaxed">{item.bibleView}</div>
                <div className="rounded-xl bg-amber-500/10 p-2.5 whitespace-pre-line leading-relaxed">
                  <p className="font-semibold text-amber-700 mb-1">Stephen&apos;s Note:</p>
                  {item.stephenNote}
                </div>
                <div className="space-y-1">
                  <p className="font-semibold">Cross-References (OT &amp; NT):</p>
                  {item.verses.map((v) => (
                    <button key={v.ref} type="button" onClick={() => { setBookId(v.bookId); setCh(v.ch); setSelectedV(v.v); setTab("read"); setView("read"); }} className="block w-full rounded-lg border border-amber-500/20 p-1.5 text-left text-[11px]">
                      <span className="font-semibold text-amber-600">{v.ref}</span> — {v.text}
                    </button>
                  ))}
                </div>
                <div className="space-y-1.5">
                  <p className="font-semibold">Main Denomination Views:</p>
                  {item.denominations.map((d) => (
                    <div key={d.name} className="rounded-lg border border-amber-500/20 p-2">
                      <p className="font-semibold text-amber-600">{d.name}</p>
                      <p className={muted}>{d.view}</p>
                    </div>
                  ))}
                </div>
                <p className="border-t pt-2 italic text-[11px]">{item.conclusion}</p>
              </div>
            ))}
          </div>
        )}

        {tab === "live" && (
          <div className="space-y-3 text-xs">
            <div className={"space-y-2 rounded-2xl border p-3 " + surface}>
              <div className="flex items-center justify-between">
                <p className="flex items-center gap-1.5 font-serif text-sm font-semibold"><Video className="size-4 text-amber-600" /> Zoom-Style Live Fellowship</p>
                <span className="rounded-full bg-green-500/15 px-2 py-0.5 text-[10px] font-semibold text-green-700">Free Plan</span>
              </div>
              <p className={muted}>Up to <b>100 participants</b> &amp; <b>1 hour</b> per meeting is <b>FREE</b>. Above 100 people or 1 hour requires a paid plan.</p>
              <input value={meetingTitle} onChange={(e) => setMeetingTitle(e.target.value)} className={"w-full rounded-xl border px-3 py-2 text-xs outline-none " + surface} />
              <div className="flex gap-2">
                <button type="button" onClick={() => { setMeetingActive((m) => !m); setMeetingLimitMsg(""); }} className={"flex-1 rounded-full py-2 font-semibold text-white " + (meetingActive ? "bg-red-600" : "bg-amber-600")}>
                  {meetingActive ? "End Live Meeting" : "Start Free Meeting (≤100)"}
                </button>
                <button type="button" onClick={() => setMeetingLimitMsg("Paid Plan required for >100 participants or >1 hour meetings. Contact Stephen on WhatsApp: +91 9589490961.")} className={"rounded-full border px-3 py-2 font-medium " + surface}>Upgrade</button>
              </div>
              {meetingLimitMsg && <p className="rounded-lg bg-amber-500/15 p-2 text-[11px] text-amber-800">{meetingLimitMsg}</p>}
              {meetingActive && (
                <div className="mt-2 rounded-xl border border-green-500/30 bg-green-500/10 p-3 text-center">
                  <p className="flex items-center justify-center gap-1 font-semibold text-green-700"><CheckCircle2 className="size-4" /> LIVE: {meetingTitle}</p>
                  <p className="mt-1 flex items-center justify-center gap-2 text-[11px] text-green-700"><Users className="size-3.5" /> 1 / 100 free · 01:00:00 timer</p>
                </div>
              )}
            </div>
          </div>
        )}

        {tab === "church" && (
          <div className="space-y-3">
            <div className="flex gap-1.5">
              <button type="button" onClick={() => setChurchFilter("churches")} className={"flex-1 rounded-full border py-1.5 text-xs font-medium " + (churchFilter === "churches" ? "border-amber-500 bg-amber-500/15" : surface)}>Nearby Churches</button>
              <button type="button" onClick={() => setChurchFilter("pastors")} className={"flex-1 rounded-full border py-1.5 text-xs font-medium " + (churchFilter === "pastors" ? "border-amber-500 bg-amber-500/15" : surface)}>Pastors &amp; Leaders</button>
            </div>

            <div className="flex gap-1.5">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-stone-400" />
                <input value={churchSearch} onChange={(e) => setChurchSearch(e.target.value)} placeholder="Search city or area..." className={"w-full rounded-full border py-2 pl-8 pr-3 text-xs outline-none " + surface} />
              </div>
              <button type="button" onClick={() => setProfileOpen((p) => !p)} className="flex items-center gap-1 rounded-full bg-amber-600 px-3 text-xs font-medium text-white">
                <Plus className="size-3.5" /> Profile
              </button>
            </div>

            <p className="flex items-center gap-1 text-xs font-semibold text-amber-600">
              <MapPin className="size-3.5" /> {churchFilter === "churches" ? "Churches" : "Pastors"} Found: {filteredChurches.length}
            </p>

            {profileOpen && (
              <form onSubmit={handleCreateProfile} className={"space-y-2 rounded-2xl border p-3 text-xs " + surface}>
                <p className="font-semibold text-amber-600">Create Church / Leader Profile</p>
                <select value={formRole} onChange={(e) => setFormRole(e.target.value)} className={"w-full rounded-lg border px-2 py-1.5 " + surface}>
                  <option>Church</option>
                  <option>Pastor</option>
                  <option>Deacon</option>
                  <option>Elder</option>
                  <option>Bishop</option>
                  <option>Evangelist</option>
                </select>
                <input required value={formName} onChange={(e) => setFormName(e.target.value)} placeholder="Church / Ministry Name" className={"w-full rounded-lg border px-2 py-1.5 " + surface} />
                <input value={formLeader} onChange={(e) => setFormLeader(e.target.value)} placeholder="Leader Name" className={"w-full rounded-lg border px-2 py-1.5 " + surface} />
                <div className="flex gap-1.5">
                  <input value={formCity} onChange={(e) => setFormCity(e.target.value)} placeholder="City" className={"w-1/2 rounded-lg border px-2 py-1.5 " + surface} />
                  <input value={formArea} onChange={(e) => setFormArea(e.target.value)} placeholder="Area" className={"w-1/2 rounded-lg border px-2 py-1.5 " + surface} />
                </div>
                <input value={formAddress} onChange={(e) => setFormAddress(e.target.value)} placeholder="Full Address" className={"w-full rounded-lg border px-2 py-1.5 " + surface} />
                <div className="flex gap-1.5">
                  <input value={formTime} onChange={(e) => setFormTime(e.target.value)} placeholder="Service Time" className={"w-1/2 rounded-lg border px-2 py-1.5 " + surface} />
                  <input value={formPhone} onChange={(e) => setFormPhone(e.target.value)} placeholder="Phone" className={"w-1/2 rounded-lg border px-2 py-1.5 " + surface} />
                </div>
                <textarea value={formMessage} onChange={(e) => setFormMessage(e.target.value)} rows={2} placeholder="Message" className={"w-full rounded-lg border px-2 py-1.5 " + surface} />
                <button type="submit" className="w-full rounded-full bg-amber-600 py-2 font-medium text-white">Save Profile to Cloud</button>
              </form>
            )}

            {filteredChurches.map((c) => (
              <div key={c.id} className={"space-y-1 rounded-2xl border p-3 text-xs " + surface}>
                <div className="flex items-center justify-between">
                  <p className="font-serif text-sm font-semibold">{c.name}</p>
                  <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] font-medium text-amber-700">{c.role}</span>
                </div>
                <p className="font-medium text-amber-600">{c.leader}</p>
                <p className={"text-[11px] " + muted}>{c.address}{c.area ? ", " + c.area : ""}, {c.city}</p>
                <div className={"flex gap-3 text-[10px] " + muted}>
                  <span className="flex items-center gap-1"><Clock className="size-3" /> {c.time}</span>
                  {c.phone && <span className="flex items-center gap-1"><Phone className="size-3" /> {c.phone}</span>}
                </div>
                <p className="mt-1 rounded-lg bg-amber-500/10 p-2 text-[11px] italic">&ldquo;{c.message}&rdquo;</p>
              </div>
            ))}
          </div>
        )}

        {tab === "more" && (
          <div className="space-y-3 text-xs">
            <div className={"space-y-2 rounded-2xl border p-3 " + surface}>
              <p className="flex items-center gap-1.5 font-semibold text-amber-600"><User className="size-4" /> My Profile &amp; Settings</p>
              <input value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} placeholder="Full Name" className={"w-full rounded-lg border px-2.5 py-1.5 " + surface} />
              <input value={profile.email} onChange={(e) => setProfile({ ...profile, email: e.target.value })} placeholder="Email ID" className={"w-full rounded-lg border px-2.5 py-1.5 " + surface} />
              <input value={profile.photo} onChange={(e) => setProfile({ ...profile, photo: e.target.value })} placeholder="Photo URL (optional)" className={"w-full rounded-lg border px-2.5 py-1.5 " + surface} />
            </div>

            <div className={"space-y-2 rounded-2xl border p-3 " + surface}>
              <p className="font-semibold text-green-700">Support &amp; Feedback (Testing App)</p>
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="flex w-full items-center justify-center gap-2 rounded-full bg-green-600 py-2 font-semibold text-white">
                <MessageSquare className="size-4" /> WhatsApp Stephen: +91 {SUPPORT_PHONE}
              </a>
              <button type="button" onClick={() => setShowWelcome(true)} className={"w-full rounded-full border py-2 text-xs font-medium " + surface}>
                Replay Welcome Announcement
              </button>
            </div>

            <div className={"space-y-2 rounded-2xl border p-3 " + surface}>
              <p className="font-semibold text-amber-600">Saved Messages ({savedMessages.length})</p>
              {savedMessages.length === 0 && <p className={muted}>No saved messages yet. Click &ldquo;Save to More&rdquo; in Ask tab.</p>}
              {savedMessages.map((m) => (
                <div key={m.id} className="rounded-xl border border-amber-500/20 p-2">
                  <p className="font-semibold">{m.title}</p>
                  <p className="text-[10px] text-amber-600">{m.badge}</p>
                </div>
              ))}
            </div>

            <div className={"space-y-2 rounded-2xl border p-3 " + surface}>
              <p className="font-semibold text-amber-600">Saved Bookmarks ({bookmarks.length})</p>
              {bookmarks.length === 0 && <p className={muted}>No bookmarks yet.</p>}
              {bookmarks.map((b) => (
                <div key={b.id} className="border-b pb-1.5">
                  <p className="font-semibold">{b.bookName} {b.ch}:{b.v}</p>
                  <p className={muted}>{b.text}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      <nav className={"fixed bottom-0 left-1/2 z-40 grid w-full max-w-md -translate-x-1/2 grid-cols-5 border-t " + surface}>
        {TABS.map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button key={t.id} type="button" onClick={() => setTab(t.id)} className={"flex flex-col items-center justify-center gap-0.5 py-2.5 text-[10px] " + (active ? "font-semibold text-amber-600" : muted)}>
              <Icon className="size-4" />{t.label}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
```
