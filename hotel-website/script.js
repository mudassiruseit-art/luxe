// Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       Preloader
       ========================================================================== */
    const preloader = document.getElementById('preloader');
    
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.style.display = 'none';
                initGSAPAnimations();
            }, 500);
        }, 1000);
    });

    /* ==========================================================================
       Custom Cursor
       ========================================================================== */
    const cursorDot     = document.querySelector('[data-cursor-dot]');
    const cursorOutline = document.querySelector('[data-cursor-outline]');
    const interactiveElements = document.querySelectorAll(
        'a, button, input, select, textarea, .service-card, .room-card, .gallery-item, .suggestion-chip'
    );

    window.addEventListener('mousemove', (e) => {
        cursorDot.style.left    = `${e.clientX}px`;
        cursorDot.style.top     = `${e.clientY}px`;
        cursorOutline.animate(
            { left: `${e.clientX}px`, top: `${e.clientY}px` },
            { duration: 500, fill: 'forwards' }
        );
    });

    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
        el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
    });

    /* ==========================================================================
       Dark Mode Toggle
       ========================================================================== */
    const themeToggle = document.getElementById('theme-toggle');
    const icon        = themeToggle.querySelector('i');
    
    const savedTheme = localStorage.getItem('luxe-theme');
    if (savedTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        icon.classList.replace('fa-moon', 'fa-sun');
    }

    themeToggle.addEventListener('click', () => {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        if (isDark) {
            document.documentElement.removeAttribute('data-theme');
            localStorage.setItem('luxe-theme', 'light');
            icon.classList.replace('fa-sun', 'fa-moon');
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('luxe-theme', 'dark');
            icon.classList.replace('fa-moon', 'fa-sun');
        }
    });

    /* ==========================================================================
       Header Scroll Effect & Mobile Menu
       ========================================================================== */
    const header        = document.getElementById('header');
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const nav           = document.querySelector('nav');
    const navOverlay    = document.getElementById('nav-overlay');

    window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.scrollY > 50);
    }, { passive: true });

    function openMobileNav() {
        nav.classList.add('active');
        if (navOverlay) navOverlay.classList.add('active');
        mobileMenuBtn.innerHTML = '<i class="fa-solid fa-xmark"></i>';
        document.body.style.overflow = 'hidden';
    }

    function closeMobileNav() {
        nav.classList.remove('active');
        if (navOverlay) navOverlay.classList.remove('active');
        mobileMenuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
        document.body.style.overflow = '';
    }

    mobileMenuBtn.addEventListener('click', () => {
        nav.classList.contains('active') ? closeMobileNav() : openMobileNav();
    });

    // Close on overlay click
    if (navOverlay) navOverlay.addEventListener('click', closeMobileNav);

    // Close on nav link click
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', closeMobileNav);
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && nav.classList.contains('active')) closeMobileNav();
    });

    /* ==========================================================================
       Hero Background Slider
       ========================================================================== */
    const heroSlides = document.querySelectorAll('.hero-slide');
    let currentSlide = 0;

    function nextSlide() {
        heroSlides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % heroSlides.length;
        heroSlides[currentSlide].classList.add('active');
    }

    if (heroSlides.length > 1) {
        setInterval(nextSlide, 5000);
    }

    /* ==========================================================================
       Forms — Booking saves to localStorage, others show alert
       ========================================================================== */

    // Room inventory config
    const ROOM_INVENTORY = { single: 20, double: 15, deluxe: 10, suite: 5 };
    const ROOM_PRICES    = { single: 120, double: 200, deluxe: 350, suite: 600 };
    const ROOM_LABELS    = { single: 'Single Room', double: 'Double Room', deluxe: 'Deluxe Room', suite: 'Suite Room' };

    // Price preview calculator
    const bRoom     = document.getElementById('b-room');
    const bCheckin  = document.getElementById('b-checkin');
    const bCheckout = document.getElementById('b-checkout');
    const priceBox  = document.getElementById('booking-price-preview');
    const priceTotal = document.getElementById('price-total');

    function updatePricePreview() {
        const roomVal = bRoom ? bRoom.value : '';
        const cin     = bCheckin ? bCheckin.value : '';
        const cout    = bCheckout ? bCheckout.value : '';
        if (!roomVal || !cin || !cout) { if (priceBox) priceBox.style.display = 'none'; return; }
        const nights = Math.ceil((new Date(cout) - new Date(cin)) / 86400000);
        if (nights <= 0) { if (priceBox) priceBox.style.display = 'none'; return; }
        const price = ROOM_PRICES[roomVal] * nights;
        if (priceBox)  priceBox.style.display = 'flex';
        if (priceTotal) priceTotal.textContent = `$${price.toLocaleString()} (${nights} night${nights > 1 ? 's' : ''})`;
    }

    if (bRoom)    bRoom.addEventListener('change', updatePricePreview);
    if (bCheckin) bCheckin.addEventListener('change', updatePricePreview);
    if (bCheckout) bCheckout.addEventListener('change', updatePricePreview);

    // Set min date for check-in to today
    const today = new Date().toISOString().split('T')[0];
    if (bCheckin)  bCheckin.min  = today;
    if (bCheckout) bCheckout.min = today;
    if (bCheckin) bCheckin.addEventListener('change', () => {
        if (bCheckout) bCheckout.min = bCheckin.value;
    });

    // Booking form submit — save to localStorage
    const bookingForm = document.getElementById('booking-form');
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const roomVal   = document.getElementById('b-room').value;
            const checkin   = document.getElementById('b-checkin').value;
            const checkout  = document.getElementById('b-checkout').value;
            const nights    = Math.ceil((new Date(checkout) - new Date(checkin)) / 86400000);
            const total     = ROOM_PRICES[roomVal] * nights;
            const bookingId = '#BK-' + Math.floor(1000 + Math.random() * 9000);
            const txnId     = '#TXN-' + Math.floor(10000 + Math.random() * 90000);

            const booking = {
                id:        bookingId,
                txnId:     txnId,
                name:      document.getElementById('b-name').value.trim(),
                email:     document.getElementById('b-email').value.trim(),
                phone:     document.getElementById('b-phone').value.trim(),
                guests:    document.getElementById('b-guests').value,
                room:      roomVal,
                roomLabel: ROOM_LABELS[roomVal],
                checkin,
                checkout,
                nights,
                total,
                payment:   document.getElementById('b-payment').value,
                status:    'Confirmed',
                date:      new Date().toISOString().split('T')[0]
            };

            // Save to localStorage
            const existing = JSON.parse(localStorage.getItem('luxe_bookings') || '[]');
            existing.push(booking);
            localStorage.setItem('luxe_bookings', JSON.stringify(existing));

            // Show success message
            bookingForm.innerHTML = `
                <div class="booking-success">
                    <div class="success-icon"><i class="fa-solid fa-circle-check"></i></div>
                    <h3>Booking Confirmed!</h3>
                    <p>Thank you, <strong>${booking.name}</strong>. Your booking is confirmed.</p>
                    <div class="success-details">
                        <div class="success-row"><span>Booking ID</span><strong>${booking.id}</strong></div>
                        <div class="success-row"><span>Room</span><strong>${booking.roomLabel}</strong></div>
                        <div class="success-row"><span>Check-in</span><strong>${booking.checkin}</strong></div>
                        <div class="success-row"><span>Check-out</span><strong>${booking.checkout}</strong></div>
                        <div class="success-row"><span>Total</span><strong style="color:var(--primary-color)">$${booking.total.toLocaleString()}</strong></div>
                    </div>
                    <p class="small-text">A confirmation has been saved. Visit the <a href="admin.html" style="color:var(--primary-color)">Admin Dashboard</a> to view all bookings.</p>
                </div>
            `;
        });
    }

    // Other forms — simple alert
    document.querySelectorAll('form:not(#booking-form)').forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Submitted successfully!');
            form.reset();
        });
    });

    /* ==========================================================================
       GSAP Animations
       ========================================================================== */
    function initGSAPAnimations() {
        gsap.registerPlugin(ScrollTrigger);

        gsap.fromTo('.gsap-reveal',
            { y: 60, opacity: 0 },
            { y: 0, opacity: 1, duration: 1.1, ease: 'power3.out' }
        );
        gsap.fromTo('.gsap-reveal-delay',
            { y: 60, opacity: 0 },
            { y: 0, opacity: 1, duration: 1.1, delay: 0.3, ease: 'power3.out' }
        );
        gsap.fromTo('.gsap-reveal-delay-2',
            { y: 60, opacity: 0 },
            { y: 0, opacity: 1, duration: 1.1, delay: 0.6, ease: 'power3.out' }
        );

        document.querySelectorAll('.section').forEach(section => {
            gsap.fromTo(section.children,
                { y: 50, opacity: 0 },
                {
                    y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out',
                    scrollTrigger: {
                        trigger: section,
                        start: 'top 80%',
                        toggleActions: 'play none none reverse'
                    }
                }
            );
        });

        // Room cards stagger
        gsap.fromTo('.room-card',
            { y: 40, opacity: 0 },
            {
                y: 0, opacity: 1, duration: 0.7, stagger: 0.15, ease: 'power3.out',
                scrollTrigger: { trigger: '.room-grid', start: 'top 80%' }
            }
        );

        // Gallery items
        gsap.fromTo('.gallery-item',
            { scale: 0.9, opacity: 0 },
            {
                scale: 1, opacity: 1, duration: 0.6, stagger: 0.08, ease: 'power2.out',
                scrollTrigger: { trigger: '.gallery-grid', start: 'top 80%' }
            }
        );
    }

    /* ==========================================================================
       CHATBOT WIDGET
       ========================================================================== */
    const chatFab         = document.getElementById('chat-fab');
    const chatWindow      = document.getElementById('chat-window');
    const chatBody        = document.getElementById('chat-body');
    const chatInput       = document.getElementById('chat-input');
    const chatSendBtn     = document.getElementById('chat-send');
    const chatCloseBtn    = document.getElementById('chat-close');
    const chatMinimizeBtn = document.getElementById('chat-minimize');
    const chatTyping      = document.getElementById('chat-typing');
    const chatSuggestions = document.getElementById('chat-suggestions');
    const fabBadge        = document.querySelector('.chat-fab-badge');
    const suggestionChips = document.querySelectorAll('.suggestion-chip');

    let isChatOpen     = false;
    let isMinimized    = false;
    let typingTimeout  = null;

    // ---- Knowledge Base ----
    const botKnowledge = [
        {
            patterns: ['hello', 'hi', 'hey', 'good morning', 'good evening', 'greetings', 'howdy'],
            response: `Hello! 👋 Welcome to **Luxe Hotel**. I'm your personal AI concierge. How may I assist you today?\n\nYou can ask me about our rooms, services, dining, spa, bookings, or anything else about your stay!`
        },
        {
            patterns: ['room', 'rooms', 'suite', 'accommodation', 'available', 'types of room', 'room types'],
            response: `We offer four exquisite room categories:\n\n🛏️ **Single Room** — $120/night\nCozy & elegant, 1 single bed, Free WiFi, Smart TV\n\n🛏️ **Double Room** — $200/night\n1 double bed, Bathtub, Coffee Maker, City View\n\n🌟 **Deluxe Room** — $350/night\nKing size bed, Ocean View, Mini Bar, Premium Amenities\n\n👑 **Suite Room** — $600/night\nLiving area, Jacuzzi, Butler Service, Panoramic Views\n\nWould you like to book a room? Just visit our [Booking](#booking) section!`
        },
        {
            patterns: ['price', 'pricing', 'cost', 'rate', 'rates', 'how much', 'tariff', 'charges'],
            response: `Here's our current pricing:\n\n• Single Room: **$120/night**\n• Double Room: **$200/night**\n• Deluxe Room: **$350/night**\n• Suite Room: **$600/night**\n\n✅ All rates include complimentary breakfast, Free WiFi, and access to the pool & gym.\n\n💡 *Book directly on our website for the best price guarantee!*`
        },
        {
            patterns: ['check-in', 'check in', 'checkin', 'check-out', 'checkout', 'check out', 'timing', 'time'],
            response: `Here are our check-in & check-out timings:\n\n🕒 **Check-in:** 3:00 PM onwards\n🕐 **Check-out:** 12:00 PM (Noon)\n\n⭐ **Early Check-in** (from 10 AM) is available upon request, subject to room availability.\n\n⭐ **Late Check-out** (until 3 PM) can be arranged for an additional fee.\n\nNeed to arrange either? Let our front desk know at +1 (555) 123-4567.`
        },
        {
            patterns: ['book', 'booking', 'reserve', 'reservation', 'how to book', 'make a reservation'],
            response: `Booking at Luxe Hotel is simple! 📅\n\n**Steps to Book:**\n1. Visit our **Booking** section on this page\n2. Select your check-in & check-out dates\n3. Choose your preferred room type\n4. Enter the number of guests\n5. Select your payment method\n6. Click **Confirm Booking**\n\n📧 You'll receive an email confirmation instantly.\n\n💳 We accept Credit/Debit Cards, PayPal, and Pay at Desk.\n\nNeed help? Call us at **+1 (555) 123-4567**.`
        },
        {
            patterns: ['restaurant', 'food', 'dining', 'eat', 'breakfast', 'lunch', 'dinner', 'menu', 'cuisine', 'chef'],
            response: `Our **Gourmet Restaurant** is a culinary destination in itself! 🍽️\n\n🌅 **Breakfast:** 7:00 AM – 10:30 AM\n☀️ **Lunch:** 12:00 PM – 3:00 PM\n🌙 **Dinner:** 7:00 PM – 11:00 PM\n\n**Cuisine Highlights:**\n• International & Continental dishes\n• Fresh seafood & premium steaks\n• Vegetarian & vegan options\n• Signature cocktails & fine wines\n\nOur Executive Chef brings 20+ years of Michelin-star experience. Reservations recommended for dinner.`
        },
        {
            patterns: ['spa', 'massage', 'wellness', 'relaxation', 'treatment', 'therapy', 'facial', 'aromatherapy'],
            response: `Welcome to our **Luxe Spa & Wellness Centre** 💆\n\n**Available Treatments:**\n• Hot Stone Massage (60/90 min)\n• Swedish & Deep Tissue Massage\n• Aromatherapy Sessions\n• Luxury Facial Treatments\n• Hydrotherapy Pool Access\n• Couples Retreat Packages\n\n⏰ **Spa Hours:** 9:00 AM – 9:00 PM daily\n\n💰 Treatments start from $80. Packages available for hotel guests at a 20% discount.\n\nBook your spa session at the front desk or call ext. 205.`
        },
        {
            patterns: ['pool', 'swimming', 'swim', 'infinity pool', 'jacuzzi'],
            response: `Our **Infinity Pool** is one of our most beloved amenities! 🏊\n\n🌊 **Pool Hours:** 7:00 AM – 10:00 PM\n🌡️ Temperature-controlled year-round\n🏖️ Poolside bar & snack service available\n🛁 Jacuzzi available in Suite rooms & Spa\n\nTowels and sunbeds are complimentary for all hotel guests. Children under 12 must be accompanied by an adult.`
        },
        {
            patterns: ['gym', 'fitness', 'workout', 'exercise', 'training'],
            response: `Our **Fitness Centre** is fully equipped for your workout needs! 💪\n\n⏰ **Gym Hours:** 6:00 AM – 11:00 PM\n\n**Equipment Available:**\n• Cardio machines (treadmills, bikes, ellipticals)\n• Free weights & resistance machines\n• Yoga & stretching area\n• Personal trainer available (advance booking)\n\nComplimentary for all hotel guests. Sports towels provided.`
        },
        {
            patterns: ['wifi', 'internet', 'connection', 'network'],
            response: `We offer **complimentary high-speed WiFi** throughout the entire hotel! 📶\n\n• Network: **LUXE_GUEST**\n• Password provided at check-in\n• Speed: Up to 500 Mbps\n• Available in all rooms, lobby, restaurant, pool area & conference rooms\n\nFor technical support, call our IT desk at ext. 300.`
        },
        {
            patterns: ['parking', 'car', 'valet', 'garage'],
            response: `We offer **secure valet parking** for all guests! 🚗\n\n🅿️ **Valet Parking:** $25/day (complimentary for Suite guests)\n🏢 **Self-Parking Garage:** $15/day\n🔒 24/7 security surveillance\n\nSimply pull up to the main entrance and our valet team will take care of your vehicle.`
        },
        {
            patterns: ['location', 'address', 'where', 'directions', 'map', 'how to get', 'nearby'],
            response: `**Luxe Hotel** is ideally located in the heart of Peshawar! 📍\n\n🏨 **Address:** 123 Luxury Avenue, University Town, Peshawar, Khyber Pakhtunkhwa, Pakistan\n\n**Getting Here:**\n✈️ Bacha Khan International Airport: 20 min by taxi/Uber\n🚗 From GT Road: 10 min drive via University Road\n🚌 Bus: Routes to University Town stop nearby\n🚗 GPS: Use "Luxe Hotel Peshawar"\n\nNeed a pickup? We offer **airport transfer services** — call +1 (555) 123-4567.`
        },
        {
            patterns: ['contact', 'phone', 'call', 'email', 'reach', 'support', 'help'],
            response: `We're always here to help! 📞\n\n**Contact Information:**\n📞 Phone: **+1 (555) 123-4567**\n📱 WhatsApp: **+1 (555) 987-6543**\n📧 Email: **info@luxehotel.com**\n🌐 Website: **www.luxehotel.com**\n\n**Front Desk:** Available 24/7\n**Concierge:** 8:00 AM – 10:00 PM\n**Emergency:** Dial 0 from any room phone\n\nYou can also use the **Contact** section on this page to send us a message.`
        },
        {
            patterns: ['cancel', 'cancellation', 'refund', 'policy', 'change booking'],
            response: `Our **Cancellation Policy** is designed to be fair and flexible:\n\n✅ **Free Cancellation:** Up to 48 hours before check-in\n⚠️ **50% Refund:** Cancellation 24–48 hours before check-in\n❌ **No Refund:** Cancellation within 24 hours of check-in\n\n**To cancel or modify a booking:**\n• Email: reservations@luxehotel.com\n• Call: +1 (555) 123-4567\n• Reference your booking confirmation number\n\nWe'll process refunds within 5–7 business days.`
        },
        {
            patterns: ['amenities', 'facilities', 'services', 'what do you offer', 'features'],
            response: `Luxe Hotel offers a comprehensive range of world-class amenities:\n\n🏊 Infinity Swimming Pool\n💆 Luxury Spa & Wellness Centre\n🍽️ Gourmet Restaurant & Bar\n💪 Fully Equipped Fitness Centre\n📶 Complimentary High-Speed WiFi\n🚗 Valet Parking\n🛎️ 24/7 Room Service\n🎭 Event & Conference Facilities\n✈️ Airport Transfer Service\n🧹 Daily Housekeeping\n👔 Laundry & Dry Cleaning\n🏪 Gift Shop & Boutique\n\nAll amenities are available to hotel guests!`
        },
        {
            patterns: ['event', 'conference', 'wedding', 'meeting', 'banquet', 'party', 'celebration'],
            response: `Luxe Hotel is the perfect venue for your special events! 🎉\n\n**Event Spaces:**\n• Grand Ballroom (capacity: 500 guests)\n• Conference Rooms (10–100 guests)\n• Rooftop Terrace (capacity: 150 guests)\n• Private Dining Room (up to 30 guests)\n\n**Services Include:**\n• Dedicated event coordinator\n• Custom catering & bar packages\n• AV equipment & technical support\n• Floral arrangements & décor\n\nContact our events team: events@luxehotel.com or +1 (555) 123-4568`
        },
        {
            patterns: ['pet', 'pets', 'dog', 'cat', 'animal'],
            response: `We love our furry guests! 🐾\n\nLuxe Hotel is **pet-friendly** with the following guidelines:\n\n✅ Pets allowed in select rooms (Single & Double)\n✅ Pet fee: $30/night\n✅ Max 2 pets per room\n✅ Pets must be leashed in common areas\n\n**Pet Amenities:**\n• Welcome treat on arrival\n• Pet bed & food bowls provided\n• Nearby dog-walking park (2 min walk)\n\nPlease inform us of your pet when booking!`
        },
        {
            patterns: ['breakfast', 'complimentary', 'included', 'free'],
            response: `Great news! 🌅 **Complimentary breakfast** is included with all room bookings!\n\n**Breakfast Buffet:**\n⏰ Served daily: 7:00 AM – 10:30 AM\n📍 Location: The Grand Restaurant, Ground Floor\n\n**Includes:**\n• Hot & cold continental options\n• Fresh fruits & juices\n• Eggs cooked to order\n• Pastries & artisan breads\n• Coffee, tea & specialty drinks\n\nRoom service breakfast is also available for an additional charge.`
        },
        {
            patterns: ['about', 'history', 'luxe hotel', 'who are you', 'tell me about'],
            response: `Welcome to **Luxe Hotel** — where luxury meets legacy! ✨\n\n🏨 **Founded:** 1999\n⭐ **Rating:** 5-Star Luxury Hotel\n🏆 **Awards:** Best Luxury Hotel 2025, Eco-Certified\n👥 **Staff:** 300+ dedicated professionals\n🛏️ **Rooms:** 150+ luxury accommodations\n\nFor over 25 years, we've been the premier destination for discerning travelers who seek the perfect blend of modern elegance and timeless charm.\n\nOur mission: *To provide unparalleled hospitality that exceeds every expectation.*`
        },
        {
            patterns: ['thank', 'thanks', 'thank you', 'appreciate', 'great', 'awesome', 'perfect', 'wonderful'],
            response: `You're most welcome! 😊 It's our pleasure to assist you.\n\nIs there anything else I can help you with? Whether it's booking a room, planning your stay, or any other questions — I'm here for you 24/7!\n\n*Wishing you a wonderful stay at Luxe Hotel.* 🌟`
        },
        {
            patterns: ['bye', 'goodbye', 'see you', 'take care', 'farewell'],
            response: `Thank you for chatting with us! 👋\n\nWe look forward to welcoming you to **Luxe Hotel**. Have a wonderful day, and don't hesitate to reach out anytime!\n\n*Safe travels!* ✈️🌟`
        }
    ];

    const defaultResponse = `I'd be happy to help! 😊 I can assist you with:\n\n• 🛏️ Room types & pricing\n• 📅 Booking & reservations\n• 🕐 Check-in/check-out times\n• 🍽️ Restaurant & dining\n• 💆 Spa & wellness\n• 🏊 Pool & gym\n• 📍 Location & directions\n• 📞 Contact information\n• 🎉 Events & conferences\n\nJust type your question or tap one of the quick options above!`;

    // ---- Helper: get current time ----
    function getTime() {
        return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }

    // ---- Helper: format markdown-like text ----
    function formatText(text) {
        return text
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            .replace(/\n/g, '<br>');
    }

    // ---- Append a message bubble ----
    function appendMessage(text, sender = 'bot', animate = true) {
        const msgEl = document.createElement('div');
        msgEl.classList.add('chat-msg', sender);

        const avatarSrc = sender === 'bot'
            ? 'https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&w=40&q=80'
            : 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=40&q=80';

        msgEl.innerHTML = `
            <img src="${avatarSrc}" alt="${sender}" class="msg-avatar">
            <div>
                <div class="msg-bubble">${formatText(text)}</div>
                <div class="msg-time">${getTime()}</div>
            </div>
        `;

        chatBody.appendChild(msgEl);
        scrollToBottom();
    }

    // ---- Typing effect for bot messages ----
    function typeMessage(text, delay = 0) {
        return new Promise(resolve => {
            setTimeout(() => {
                showTyping();
                const typingDuration = Math.min(Math.max(text.length * 18, 800), 2500);
                setTimeout(() => {
                    hideTyping();
                    appendMessage(text, 'bot');
                    resolve();
                }, typingDuration);
            }, delay);
        });
    }

    function showTyping() {
        chatTyping.classList.add('visible');
        scrollToBottom();
    }

    function hideTyping() {
        chatTyping.classList.remove('visible');
    }

    function scrollToBottom() {
        setTimeout(() => {
            chatBody.scrollTop = chatBody.scrollHeight;
        }, 50);
    }

    // ---- Find best matching response ----
    function getBotResponse(userInput) {
        const input = userInput.toLowerCase().trim();
        let bestMatch = null;
        let bestScore = 0;

        for (const entry of botKnowledge) {
            for (const pattern of entry.patterns) {
                if (input.includes(pattern)) {
                    const score = pattern.length;
                    if (score > bestScore) {
                        bestScore = score;
                        bestMatch = entry.response;
                    }
                }
            }
        }

        return bestMatch || defaultResponse;
    }

    // ---- Send a user message ----
    function sendMessage(text) {
        const trimmed = text.trim();
        if (!trimmed) return;

        // Hide suggestions after first message
        chatSuggestions.classList.add('hidden');

        appendMessage(trimmed, 'user');
        chatInput.value = '';

        const response = getBotResponse(trimmed);
        typeMessage(response, 300);
    }

    // ---- Open / Close chat ----
    function openChat() {
        isChatOpen = true;
        chatWindow.classList.add('open');
        chatFab.classList.add('open');
        fabBadge.classList.add('hidden');

        // Send welcome message on first open
        if (chatBody.children.length === 0) {
            const dateSep = document.createElement('div');
            dateSep.className = 'chat-date-sep';
            dateSep.textContent = 'Today';
            chatBody.appendChild(dateSep);

            typeMessage(`Hello! 👋 Welcome to **Luxe Hotel**.\n\nI'm your personal AI concierge, here to help you 24/7. How can I make your experience extraordinary today?`, 400);
        }

        setTimeout(() => chatInput.focus(), 400);
    }

    function closeChat() {
        isChatOpen = false;
        isMinimized = false;
        chatWindow.classList.remove('open', 'minimized');
        chatFab.classList.remove('open');
    }

    function minimizeChat() {
        isMinimized = !isMinimized;
        chatWindow.classList.toggle('minimized', isMinimized);
        chatMinimizeBtn.querySelector('i').className = isMinimized
            ? 'fa-solid fa-chevron-up'
            : 'fa-solid fa-minus';
    }

    // ---- Event Listeners ----
    chatFab.addEventListener('click', () => {
        if (isChatOpen) {
            closeChat();
        } else {
            openChat();
        }
    });

    chatFab.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            chatFab.click();
        }
    });

    chatCloseBtn.addEventListener('click', closeChat);
    chatMinimizeBtn.addEventListener('click', minimizeChat);

    chatSendBtn.addEventListener('click', () => sendMessage(chatInput.value));

    chatInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage(chatInput.value);
        }
    });

    // Suggestion chips
    suggestionChips.forEach(chip => {
        chip.addEventListener('click', () => {
            sendMessage(chip.dataset.msg);
        });
    });

    // Close chat when clicking outside
    document.addEventListener('click', (e) => {
        if (isChatOpen && !chatWindow.contains(e.target) && !chatFab.contains(e.target)) {
            // Don't auto-close — let user explicitly close
        }
    });

});
