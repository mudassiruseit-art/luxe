// ============================================================
// Luxe Hotel — Admin Login JS
// Firebase Auth Compat SDK
// ============================================================

document.addEventListener('DOMContentLoaded', () => {

    console.log('[Login] DOMContentLoaded fired.');
    console.log('[Login] firebase defined:', typeof firebase !== 'undefined');
    console.log('[Login] window.auth defined:', !!window.auth);

    // ── Elements ─────────────────────────────────────────────
    const preloader     = document.getElementById('preloader');
    const loginForm     = document.getElementById('login-form');
    const emailInput    = document.getElementById('admin-email');
    const passInput     = document.getElementById('admin-password');
    const errorBox      = document.getElementById('login-error-msg');
    const errorText     = document.getElementById('error-text');
    const loginBtn      = document.getElementById('login-btn');
    const btnText       = document.getElementById('btn-text');

    // ── Safety: Firebase must be loaded ──────────────────────
    if (typeof firebase === 'undefined' || !window.auth) {
        console.error('[Login] Firebase not loaded! Check script order in login.html.');
        showError('Firebase failed to load. Please check your internet connection and reload.');
        hidePreloader();
        return;
    }

    // ── Auth State Observer ───────────────────────────────────
    // Fires once immediately with current auth state
    let authChecked = false;

    window.auth.onAuthStateChanged((user) => {
        console.log('[Login] onAuthStateChanged fired. User:', user ? user.email : 'null');

        if (!authChecked) {
            authChecked = true;
            hidePreloader(); // Always hide preloader after first auth check
        }

        if (user) {
            // Already logged in — go to dashboard
            console.log('[Login] User already authenticated. Redirecting to admin.html...');
            window.location.replace('admin.html');
        }
        // If no user, do nothing — show the login form (already visible)
    });

    // ── Custom Cursor ─────────────────────────────────────────
    const cursorDot     = document.querySelector('[data-cursor-dot]');
    const cursorOutline = document.querySelector('[data-cursor-outline]');
    if (cursorDot && cursorOutline) {
        window.addEventListener('mousemove', (e) => {
            cursorDot.style.left = `${e.clientX}px`;
            cursorDot.style.top  = `${e.clientY}px`;
            cursorOutline.animate(
                { left: `${e.clientX}px`, top: `${e.clientY}px` },
                { duration: 500, fill: 'forwards' }
            );
        });
    }

    // ── Login Form Submit ─────────────────────────────────────
    if (!loginForm) {
        console.error('[Login] #login-form not found in DOM!');
        return;
    }

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const email    = emailInput ? emailInput.value.trim() : '';
        const password = passInput  ? passInput.value         : '';

        console.log('[Login] Submit fired. Email:', email, '| Password length:', password.length);

        // Clear previous error
        hideError();

        // Validate inputs
        if (!email || !password) {
            showError('Please enter both email and password.');
            return;
        }

        // Set loading state
        setLoading(true);

        // ── Firebase signInWithEmailAndPassword ───────────────
        console.log('[Login] Calling signInWithEmailAndPassword...');

        window.auth.signInWithEmailAndPassword(email, password)
            .then((userCredential) => {
                console.log('[Login] SUCCESS. User:', userCredential.user.email);
                if (btnText) btnText.textContent = 'Success! Redirecting...';
                // onAuthStateChanged will fire and redirect automatically
            })
            .catch((error) => {
                // ── Full error logging ────────────────────────
                console.error('[Login] FAILED.');
                console.error('[Login] Error code:', error.code);
                console.error('[Login] Error message:', error.message);

                setLoading(false);

                // ── Map error codes to user-friendly messages ─
                switch (error.code) {
                    case 'auth/invalid-credential':
                    case 'auth/wrong-password':
                    case 'auth/user-not-found':
                        showError(
                            'Invalid email or password. ' +
                            'Make sure this user exists in Firebase Console → Authentication → Users ' +
                            'and that Email/Password sign-in is enabled.'
                        );
                        break;
                    case 'auth/invalid-email':
                        showError('The email address format is invalid.');
                        break;
                    case 'auth/user-disabled':
                        showError('This admin account has been disabled. Contact support.');
                        break;
                    case 'auth/too-many-requests':
                        showError('Too many failed attempts. Account temporarily locked. Try again later or reset your password.');
                        break;
                    case 'auth/network-request-failed':
                        showError('Network error. Check your internet connection and try again.');
                        break;
                    case 'auth/operation-not-allowed':
                        showError('Email/Password sign-in is not enabled. Go to Firebase Console → Authentication → Sign-in method and enable it.');
                        break;
                    case 'auth/configuration-not-found':
                        showError('Firebase project configuration error. Check your authDomain and projectId in firebase-config.js.');
                        break;
                    default:
                        showError('Login failed: ' + error.code + '. Check the browser console for details.');
                }

                // Shake animation
                if (window.gsap) {
                    gsap.fromTo('.login-form-wrapper',
                        { x: -10 },
                        { x: 10, duration: 0.07, yoyo: true, repeat: 5,
                          onComplete: () => gsap.set('.login-form-wrapper', { x: 0 }) }
                    );
                }
            });
    });

    // ── Helpers ───────────────────────────────────────────────
    function hidePreloader() {
        if (!preloader) return;
        preloader.style.opacity = '0';
        setTimeout(() => {
            preloader.style.display = 'none';
            runEntranceAnimations();
        }, 400);
    }

    function runEntranceAnimations() {
        if (!window.gsap) return;
        const tl = gsap.timeline();
        tl.fromTo('.gsap-fade-up',
            { y: 40, opacity: 0 },
            { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }
        );
        tl.fromTo('.gsap-stagger',
            { x: 30, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: 'power3.out' },
            '-=0.6'
        );
    }

    function showError(msg) {
        if (errorText) errorText.textContent = msg;
        if (errorBox)  errorBox.style.display = 'flex';
        console.warn('[Login] Showing error to user:', msg);
    }

    function hideError() {
        if (errorBox) errorBox.style.display = 'none';
    }

    function setLoading(state) {
        if (loginBtn) loginBtn.classList.toggle('loading', state);
        if (loginBtn) loginBtn.disabled = state;
        if (btnText)  btnText.textContent = state ? 'Authenticating...' : 'Sign In Securely';
    }

});
