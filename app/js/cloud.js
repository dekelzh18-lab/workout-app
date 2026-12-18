// הענן: Firebase Auth (התחברות עם Google) ו-Firestore (שמירת נתונים).
// Firestore שומר עותק מקומי, כך שקריאה וכתיבה עובדות גם בלי רשת ומסתנכרנות כשהיא חוזרת.
// הנתונים: users/{uid}/kv/{key} = { json: <הערך כ-JSON>, updated: <זמן שרת> }
import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged }
  from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js';
import { initializeFirestore, persistentLocalCache, persistentMultipleTabManager,
  doc, getDoc, getDocFromCache, setDoc, getDocs, collection, onSnapshot, serverTimestamp }
  from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js';
import { firebaseConfig } from './firebase-config.js';

const WA = window.WA;

if (!firebaseConfig.apiKey) {
  WA._cloudResolve(null);
} else {
  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);
  const db = initializeFirestore(app, {
    localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() })
  });

  let user = null;
  let known = false;
  const listeners = [];
  let firstState;
  const authKnown = new Promise((r) => { firstState = r; });

  onAuthStateChanged(auth, (u) => {
    user = u;
    known = true;
    firstState();
    listeners.forEach((cb) => cb(u));
  });

  const ref = (key) => {
    if (!user) throw Object.assign(new Error('לא מחובר'), { code: 'signed-out' });
    return doc(db, 'users', user.uid, 'kv', key);
  };
  const parse = (snap) => (snap.exists() ? JSON.parse(snap.data().json) : null);

  WA._cloudResolve({
    authKnown,
    user: () => user,
    // נקרא עם המשתמש הנוכחי (או null), ושוב בכל התחברות או התנתקות.
    onUser: (cb) => { listeners.push(cb); if (known) cb(user); },
    // חייב להיקרא ישירות מתוך לחיצה, אחרת Safari חוסם את החלון.
    signIn: () => signInWithPopup(auth, new GoogleAuthProvider()),
    signOut: () => signOut(auth),
    get: async (key) => {
      const r = ref(key);
      try {
        return parse(await getDoc(r));
      } catch (e) {
        // בלי רשת, getDoc נכשל אם המסמך לא במטמון. מנסים את המטמון במפורש.
        if (e && e.code === 'unavailable') {
          try { return parse(await getDocFromCache(r)); } catch (e2) { return null; }
        }
        throw e;
      }
    },
    // הכתיבה נכנסת מיד לעותק המקומי. synced מתממש כשהשרת אישר אותה.
    set: (key, val) => {
      const synced = setDoc(ref(key), { json: JSON.stringify(val), updated: serverTimestamp() });
      synced.catch(() => {});
      return { synced };
    },
    all: async () => {
      if (!user) throw Object.assign(new Error('לא מחובר'), { code: 'signed-out' });
      const out = {};
      (await getDocs(collection(db, 'users', user.uid, 'kv'))).forEach((s) => { out[s.id] = JSON.parse(s.data().json); });
      return out;
    },
    // מאזין למסמך. cb(value, { pending, fromCache }) — pending אומר שיש כתיבה שעוד לא הגיעה לשרת.
    watch: (key, cb) => onSnapshot(ref(key), { includeMetadataChanges: true }, (snap) => {
      cb(parse(snap), { pending: snap.metadata.hasPendingWrites, fromCache: snap.metadata.fromCache });
    })
  });
}
