```react
import React, { useState, useEffect, useRef, useMemo } from "react";
import { initializeApp } from "firebase/app";
import { getAuth, signInAnonymously, signInWithCustomToken, onAuthStateChanged } from "firebase/auth";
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
  VideoOff,
  User,
  CheckCircle2,
  MessageSquare,
  ShieldCheck,
  RefreshCw,
  BookMarked,
  Layers,
  AlertCircle,
  Settings,
  ExternalLink,
} from "lucide-react";

// --- Firebase Setup (Safe Initialization) ---
const defaultFirebaseConfig = {
  apiKey: "AIzaSyCoviCBbTOuoaDWCPxLKwYGr2WhW0d7lk4",
  authDomain: "the-word-app-fd897.firebaseapp.com",
  projectId: "the-word-app-fd897",
  storageBucket: "the-word-app-fd897.firebasestorage.app",
  messagingSenderId: "1054842986744",
  appId: "1:1054842986744:web:334eebcb1c79cedce41b0d",
  measurementId: "G-M99SRQ4WM7",
};

const firebaseConfig =
  typeof __firebase_config !== "undefined"
    ? JSON.parse(__firebase_config)
    : defaultFirebaseConfig;

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const appId = typeof __app_id !== "undefined" ? __app_id : "the-word-app";

// --- Constants & Configuration ---
const SUPPORT_PHONE = "9589490961";
const WHATSAPP_URL =
  "https://wa.me/91" +
  SUPPORT_PHONE +
  "?text=" +
  encodeURIComponent(
    "Hello Stephen Alexander, I am testing The Word App and would like to share my feedback:"
  );

const ANNOUNCEMENT_VOICE =
  "We don't keep your data with us, nor do we share or use your data. This Bible translation stays close to the original Hebrew, Greek, and ancient manuscripts rather than being tied to a single version like KJV, ESV, or NASB. This app is made by Stephen Alexander to the glory of God, to encourage the believer to understand His Word.";

const LANGS = [
  { id: "en", label: "English", short: "EN", speech: "en-US" },
  { id: "hi", label: "हिन्दी (Hindi)", short: "HI", speech: "hi-IN" },
  { id: "pa", label: "ਪੰਜਾਬੀ (Punjabi)", short: "PA", speech: "pa-IN" },
  { id: "ml", label: "മലയാളം (Malayalam)", short: "ML", speech: "ml-IN" },
  { id: "es", label: "Español", short: "ES", speech: "es-ES" },
  { id: "fr", label: "Français", short: "FR", speech: "fr-FR" },
  { id: "ta", label: "தமிழ் (Tamil)", short: "TA", speech: "ta-IN" },
  { id: "te", label: "తెలుగు (Telugu)", short: "TE", speech: "te-IN" },
];

const TABS = [
  { id: "read", label: "Read", icon: BookOpen },
  { id: "ask", label: "Ask", icon: MessageCircle },
  { id: "live", label: "Live", icon: Radio },
  { id: "church", label: "Church", icon: Church },
  { id: "more", label: "More", icon: Rows3 },
];

const DURATIONS = [5, 10, 15, 30, 45, 60];

// Complete 66 Books of the Bible (39 OT + 27 NT)
const BOOKS = [
  { id: 1, name: "Genesis", testament: "ot", chapters: 50, author: "Moses", audience: "Israel", date: "c. 1445 BC", rootNote: "Hebrew: Bereshith ('In the beginning'). Foundations of creation, fall, and covenant." },
  { id: 2, name: "Exodus", testament: "ot", chapters: 40, author: "Moses", audience: "Israel", date: "c. 1445 BC", rootNote: "Hebrew: Shemoth ('Names'). Redemption from bondage and giving of the Law." },
  { id: 3, name: "Leviticus", testament: "ot", chapters: 27, author: "Moses", audience: "Israel", date: "c. 1445 BC", rootNote: "Hebrew: Vayikra ('And He called'). Call to holiness before a holy God." },
  { id: 4, name: "Numbers", testament: "ot", chapters: 36, author: "Moses", audience: "Israel", date: "c. 1405 BC", rootNote: "Hebrew: Bemidbar ('In the wilderness'). Faithfulness of God amid unbelief." },
  { id: 5, name: "Deuteronomy", testament: "ot", chapters: 34, author: "Moses", audience: "Israel", date: "c. 1405 BC", rootNote: "Greek: Deuteronomion ('Second Law'). Covenant renewal before entering Canaan." },
  { id: 6, name: "Joshua", testament: "ot", chapters: 24, author: "Joshua", audience: "Israel", date: "c. 1390 BC", rootNote: "Hebrew: Yehoshua ('The Lord saves'). Fulfilling God's promises." },
  { id: 7, name: "Judges", testament: "ot", chapters: 21, author: "Samuel", audience: "Israel", date: "c. 1050 BC", rootNote: "Hebrew: Shophetim. Cycles of rebellion, judgment, repentance, and deliverance." },
  { id: 8, name: "Ruth", testament: "ot", chapters: 4, author: "Samuel", audience: "Israel", date: "c. 1000 BC", rootNote: "Hebrew: Ruth. Kinsman-redeemer foreshadowing Christ." },
  { id: 9, name: "1 Samuel", testament: "ot", chapters: 31, author: "Samuel / Nathan", audience: "Israel", date: "c. 930 BC", rootNote: "Hebrew: Shemuel. Transition from judges to kingship." },
  { id: 10, name: "2 Samuel", testament: "ot", chapters: 24, author: "Nathan & Gad", audience: "Israel", date: "c. 930 BC", rootNote: "The Davidic covenant pointing to the eternal King." },
  { id: 11, name: "1 Kings", testament: "ot", chapters: 22, author: "Jeremiah", audience: "Judah", date: "c. 550 BC", rootNote: "Solomon's wisdom and the tragic division of the kingdom." },
  { id: 12, name: "2 Kings", testament: "ot", chapters: 25, author: "Jeremiah", audience: "Judah", date: "c. 550 BC", rootNote: "Consequences of idolatry leading to exile." },
  { id: 13, name: "1 Chronicles", testament: "ot", chapters: 29, author: "Ezra", audience: "Returned Exiles", date: "c. 450 BC", rootNote: "Priestly perspective on David's reign and temple worship." },
  { id: 14, name: "2 Chronicles", testament: "ot", chapters: 36, author: "Ezra", audience: "Returned Exiles", date: "c. 450 BC", rootNote: "History of Judah's kings and revival under faithful leaders." },
  { id: 15, name: "Ezra", testament: "ot", chapters: 10, author: "Ezra", audience: "Returned Exiles", date: "c. 440 BC", rootNote: "Rebuilding the temple and restoring the Law." },
  { id: 16, name: "Nehemiah", testament: "ot", chapters: 13, author: "Nehemiah", audience: "Returned Exiles", date: "c. 430 BC", rootNote: "Rebuilding Jerusalem's walls and covenant reformation." },
  { id: 17, name: "Esther", testament: "ot", chapters: 10, author: "Mordecai", audience: "Jews
```
