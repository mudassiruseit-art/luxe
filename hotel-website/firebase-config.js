// ============================================================
// Luxe Hotel — Firebase Configuration
// IMPORTANT: This uses the ACTIVE project: manage-e6fd1
// Make sure your admin user is created in THIS project's
// Firebase Console → Authentication → Users
// ============================================================

//  const firebaseConfig = {
//    apiKey:            "AIzaSyDzp4ePRWEWlGCZSK77pXPiLS3i0VP2OT4",
//     authDomain:        "manage-e6fd1.firebaseapp.com",
//     projectId:         "manage-e6fd1",
//    storageBucket:     "manage-e6fd1.appspot.com",
//    messagingSenderId: "285500960532",
//     appId:             "1:285500960532:web:53c9ab18c23fa394bc9c01"
//  };
 //For Firebase JS SDK v7.20.0 and later, measurementId is optional
// const firebaseConfig = {
//  apiKey: "AIzaSyCMa8vcP1bd7QchTRQQ1EtKO4i-6HGhcXI",
//  authDomain: "anit-8b2f2.firebaseapp.com",
//   projectId: "anit-8b2f2",
//    storageBucket: "anit-8b2f2.firebasestorage.app",
//   messagingSenderId: "456898327902",
//   appId: "1:456898327902:web:c691978724e9a362524bcf",
//   measurementId: "G-3JBJK155TC"
// };
const firebaseConfig = {
  apiKey: "AIzaSyDUIjG2R91Q0O-fF_kUMEWG4_73u_I54Us",
authDomain: "login-38a42.firebaseapp.com",
 projectId: "login-38a42",
 storageBucket: "login-38a42.firebasestorage.app",
 messagingSenderId: "641596530311",
 appId: "1:641596530311:web:174b2937b4e7d873aaa222",
 measurementId: "G-CYL0EE5XW1"
 };
// ── Initialize Firebase only once ──────────────────────────
if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
    console.log('[Firebase] Initialized project:', firebaseConfig.projectId);
} else {
    console.log('[Firebase] Already initialized.');
}

// ── Get auth instance ──────────────────────────────────────
const _auth = firebase.auth();

// ── Set LOCAL persistence (stay logged in until logout) ────
// Must be set BEFORE exposing window.auth
_auth.setPersistence(firebase.auth.Auth.Persistence.LOCAL)
    .then(() => {
        console.log('[Firebase] Persistence set to LOCAL.');
    })
    .catch((err) => {
        console.warn('[Firebase] Persistence warning:', err.code, err.message);
    });

// ── Expose globally ────────────────────────────────────────
window.auth = _auth;
window.firebaseReady = true;

console.log('[Firebase] Auth ready. window.auth =', !!window.auth);
